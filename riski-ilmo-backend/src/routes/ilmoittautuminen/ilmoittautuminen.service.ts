import { broadcastParticipantCount } from "../../util/broadCastParticipantCount.js";
import { streamClients } from "../routeBarrel.js";
import { ParticipantCreateTypes } from "../../validation/participant.schema.js";
import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errorHandler/errors.js";
import { transporter } from "../../email/transporters.js";
import { mails } from "../../email/mails.js";

export const signupParticipant = async (
  formId: string,
  participantData: ParticipantCreateTypes
) => {
  const {participant, event, reservePosition} = await prisma.$transaction( //Atomic database operation, prevents race conditions
    async (tx) => {
      // Throws P2025 if the form doesn't exist -> handler returns 404
      const form = await tx.form.findUniqueOrThrow({
        where: { id: formId },
        include: { event: true },
      });

      // Sign-up window: a missing start or end date means no limit on that side
      const now = new Date();
      const { signupStarts, signupEnds } = form.event;
      if (signupStarts && now < signupStarts) {
        throw new AppError(400, 'Ilmoittautuminen ei ole vielä alkanut');
      }
      if (signupEnds && now > signupEnds) {
        throw new AppError(400, 'Ilmoittautuminen on päättynyt');
      }

      // Orders stay 1…N per form (delete closes gaps), so the count is also the last order
      const count = await tx.participant.count({ where: { formId } });

      // A full event still takes sign-ups as reserves when reserves are enabled
      const max = form.event.maxParticipants;
      const isFull = max != null && count >= max;
      if (isFull && !form.event.reserveEnabled) {
        throw new AppError(400, 'Tapahtuma on täynnä');
      }
      // The reserve list holds half of max participants, rounded up (max 5 -> 3 reserves)
      if (isFull && count >= max + Math.ceil(max / 2)) {
        throw new AppError(400, 'Tapahtuma ja varasijat ovat täynnä');
      }

      const participant = await tx.participant.create({
        data: { ...participantData, formId, order: count + 1 }, // goes last in the queue
      });
      // 1 = first reserve; null when the participant fits in the quota
      const reservePosition = isFull ? count + 1 - max : null;
      return { participant, event: form.event, reservePosition };
    },
    { isolationLevel: 'Serializable' }
  );
  // Broadcast only after the transaction has committed
  broadcastParticipantCount(formId, streamClients);
  const { name, userEmail } = participantData;
  await transporter.sendMail(reservePosition === null
    ? mails.signedUp(name, userEmail, event)
    : mails.signedUpAsReserve(name, userEmail, event, reservePosition)
  );
  return participant;
};