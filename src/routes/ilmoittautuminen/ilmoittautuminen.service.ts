import { broadcastParticipantCount } from "../../util/broadCastParticipantCount.js";
import { streamClients } from "../routeBarrel.js";
import { ParticipantCreateTypes } from "../../validation/participant.schema.js";
import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errorHandler/errors.js";

export const signupParticipant = async (
  formId: string,
  participantData: ParticipantCreateTypes
) => {
  const participant = await prisma.$transaction( //Atomic database operation, prevents race conditions
    async (tx) => {
      // Throws P2025 if the form doesn't exist -> handler returns 404
      const form = await tx.form.findUniqueOrThrow({
        where: { id: formId },
        select: {
          event: { select: { maxParticipants: true /*, closesAt: true */ } },
        },
      });

      // TODO: check if the event is still open (closesAt) here

      const max = form.event.maxParticipants;
      if (max != null) {
        const count = await tx.participant.count({ where: { formId } });
        if (count >= max) {
          throw new AppError(400, 'Tapahtuma on täynnä');
        }
      }

      return tx.participant.create({ data: { ...participantData, formId } });
    },
    { isolationLevel: 'Serializable' }
  );

  // Broadcast only after the transaction has committed
  broadcastParticipantCount(formId, streamClients);
  return participant;
};