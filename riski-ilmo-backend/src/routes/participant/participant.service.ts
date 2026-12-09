import { mails } from "../../email/mails.js";
import { transporter } from "../../email/transporters.js";
import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errorHandler/errors.js";
import { ParticipantBase, ParticipantUpdateManyTypes} from "../../validation/participant.schema.js";

export const getParticipantsByFormId = async (id: string) => {
  return prisma.participant.findMany({
        where: { formId: id },
        orderBy: { order: "asc" }, // sign-up order: quota first, then reserves
  });
}

// Return placeholder names when the event hides participant names.
export const getParticipantNamesByFormId = async (formId: string) => {
  const participants = await prisma.participant.findMany({
    where: { formId },
    select: {
      name: true, // only fetch the name field
      form: { select: { event: { select: { hideParticipantNames: true } } } },
    },
    orderBy: { order: "asc" }, // sign-up order: quota first, then reserves
  });

  //Every participant shares the same event, so the first one's flag applies to all
  if (participants[0]?.form.event.hideParticipantNames) {
    return participants.map((_, index) => `Piilotettu nimi ${index + 1}`);
  }
  return participants.map((p) => p.name); //Returns [] if none
};

// Public participant count: reserves past the max aren't counted, so a full event shows 24/24
export const getFormsParticipantCount = async (formId: string) => {
  const max = await getFormsMaxParticipants(formId);
  const participantcount = await prisma.participant.count({
      where: {
        formId: formId
      }
  })
  return max === null ? participantcount : Math.min(participantcount, max);
}

export const getFormsMaxParticipants = async (formId: string): Promise<number | null> => {
    try {
        const form = await prisma.form.findUnique({
          where: { id: formId },
        });

        if (!form || !form.eventId) {
          throw new Error("Form not found or missing eventId");
        }

        const event = await prisma.event.findUnique({
          where: { 
              id: form.eventId
          },
        });

        return event?.maxParticipants ?? null;
    } catch (error) {
        console.error('Error fetching maxParticipants:', error);
        return null; // or throw error if you want upstream handling
    }
};

export const updateManyParticipants = async (participants: ParticipantUpdateManyTypes) => {
  return Promise.all(
    participants.map(({ id, ...data }) =>
      prisma.participant.update({
        where: { id },
        data,
      })
    )
  );
};

export const setParticipantAttendance = (id: string, hasAttended: boolean) => {
  return prisma.participant.update({
    where: { id },
    data: { hasAttended },
  });
};

// Move everyone after a deleted participant up one place, so a form's orders stay 1…N
const reorderParticipants = (
  transactioner: Prisma.TransactionClient,
  formId: string,
  deletedOrder: number,
) => {
  return transactioner.participant.updateMany({
    where: { formId, order: { gt: deletedOrder } }, // gt: greater than
    data: { order: { decrement: 1 } },
  });
};

// Participants whose quota/reserve status flips when max goes oldLimit -> newLimit (null = no limit):
// lower < order <= upper, so the upper limit is included: limits 4 and 5 return only order 5.
export const getParticipantsBetweenLimits = async (
  transactioner: Prisma.TransactionClient,
  formId: string,
  oldLimit: number | null,
  newLimit: number | null,
) => {
  if (oldLimit === newLimit) return []; // quota unchanged, nobody moves

  const lower = oldLimit === null ? newLimit : newLimit === null ? oldLimit : Math.min(oldLimit, newLimit); //take smaller of the 2 when both
  const upper = oldLimit === null || newLimit === null ? null : Math.max(oldLimit, newLimit); //take hier of the 2 when both are present

  return transactioner.participant.findMany({
    // lte: undefined is ignored by Prisma, so a null upper limit means "everyone above lower"
    where: { formId, order: { gt: lower!, lte: upper ?? undefined } }, // aka: order > lower && order <= upper
    orderBy: { order: "asc" },
  });
};

//delete participant and return the rest that still remain on the same form
export const deleteParticipant = async (id: string) => {
  
  const {deleted, movedIn} = await prisma.$transaction(
    async (transactioner) => {

      const deleted = await transactioner.participant.delete({
        where: { id },
        include: { form: { include: { event: true } } },
      });
      await reorderParticipants(transactioner, deleted.formId, deleted.order);

      // A freed spot inside the quota pulls the first reserve up to the last spot (order = max).
      // After the reorder that works like the quota growing from max - 1 to max.
      const max = deleted.form.event.maxParticipants;
      const movedIn = max != null && deleted.order <= max
        ? await getParticipantsBetweenLimits(transactioner, deleted.formId, max - 1, max)
        : [];

      return { deleted, movedIn };
    },
    { isolationLevel: 'Serializable' } // same as sign-up, so its count + 1 can't clash
  )
  //Send mail to the deleted person's address after the transaction is completed
  await transporter.sendMail(mails.signUpCancelled(deleted.name, deleted.userEmail, deleted.form.event));

  // Tell the participant who moved from the reserve list into the quota that they got in
  await Promise.all(
    movedIn.map((p) =>
      transporter.sendMail(mails.movedFromReserve(p.name, p.userEmail, deleted.form.event))
    )
  );
  
  //get the rest of the participants after deletion using deleted obj's form id
  //might break if architecture changes to multi form model
  const participants = (await getParticipantsByFormId(deleted.formId))
    .map((p) => ParticipantBase.parse(p));

  return {deleted, participants};

};