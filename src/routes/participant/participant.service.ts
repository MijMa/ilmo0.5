import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errors.js";
import { ParticipantBase, ParticipantUpdateManyTypes} from "../../validation/participant.schema.js";

export const getParticipantsByFormId = async (id: string) => {
  return prisma.participant.findMany({
        where: { formId: id },
  });
}

export const getParticipantNamesByFormId = async (formId: string) => {
  const participants = await prisma.participant.findMany({
    where: { formId },
    select: { name: true }, // only fetch the name field
  });
  if (!participants || participants.length === 0) {
    throw new AppError(204, 'No participants found for this form');
  }
  return participants;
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
  const deleted = await prisma.participant.delete({ where: { id } });
  //get the rest of the participants after deletion using deleted obj's form id
    //might break if architecture changes to multi form model
  const participants = await getParticipantsByFormId(deleted.formId);

  return {
    deletedId: deleted.id,
    participants: participants.map((p) => ParticipantBase.parse(p)),
  };
};