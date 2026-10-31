import { mails } from "../../email/mails.js";
import { transporter } from "../../email/transporters.js";
import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errorHandler/errors.js";
import { ParticipantBase, ParticipantUpdateManyTypes} from "../../validation/participant.schema.js";

export const getParticipantsByFormId = async (id: string) => {
  return prisma.participant.findMany({
        where: { formId: id },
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
  });

  //Every participant shares the same event, so the first one's flag applies to all
  if (participants[0]?.form.event.hideParticipantNames) {
    return participants.map((_, index) => `Piilotettu nimi ${index + 1}`);
  }
  return participants.map((p) => p.name); //Returns [] if none
};

export const getFormsParticipantCount = async (formId: string) => {
  const participantcount = await prisma.participant.count({
      where: {
        formId: formId
      }
  })
  return participantcount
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

//delete participant and return the rest that still remain on the same form
export const deleteParticipant = async (id: string) => {
  const deleted = await prisma.participant.delete({ 
    where: { id },
    include: { form: { include: { event: true } } },
  });
  await transporter.sendMail(mails.signUpCancelled(deleted.name, deleted.userEmail, deleted.form.event));
  //get the rest of the participants after deletion using deleted obj's form id
  //might break if architecture changes to multi form model
  const participants = await getParticipantsByFormId(deleted.formId);

  return {
    deletedId: deleted.id,
    participants: participants.map((p) => ParticipantBase.parse(p)),
  };
};