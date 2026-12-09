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
  
  const {deleted, participants} = await prisma.$transaction(
    async (transactioner) => {

      const deleted = await transactioner.participant.delete({ 
        where: { id },
        include: { form: { include: { event: true } } },
      });
      //get the rest of the participants after deletion using deleted obj's form id
      //might break if architecture changes to multi form model
      const participants = await getParticipantsByFormId(deleted.formId);

      return {
        deleted,
        participants: participants.map((p) => ParticipantBase.parse(p)),
      };
    }
  )
  //Send mail to the deleted person's address after the transaction is completed
  await transporter.sendMail(mails.signUpCancelled(deleted.name, deleted.userEmail, deleted.form.event));

  //after this
  // reorder the order columns of the associated participants of the same form as the deleted participant was in
  // use a reordering function

  //Than
  // send mail to the user that got into the event
  // use a comparison function (participants before and optionally after)
  //   The comparison function could be named checkEnrollment
  //   Takes in a list of participants and a deleted participant?, and a event max participants and a previous max participants?
  //     Depending on the provided values runs a fancy algorithm for determining what changed and who to email

  /*
    overall other endpoints that need this kind of ordering&mail logic will also be

    *Adding a participant (here no ordering logic is required), just adding +1 to participant order
    *Editing a form(and its max participants - or +) (here no ordering logic is required)
    _> ** so I only need ordering logic here! but function still keeps things clean - 1
    __> ** but its different for calculating WHO gets into the event and receives signup email, 
              that is needed on add?, maxPedit, delete - 3?
              I THINK add and delete are super simple, they do not need a registering function, just a participants[] maxP comparison
              maybe we just write a checkRanges function?

    **must edit add/signup seperately to check for the treshold?

    **Participants should not be able to edit their order property, admin participant data update should not edit it either
  */
  return {deleted, participants};
};