import { broadcastParticipantCount } from "../../util/broadCastParticipantCount.js";
import { streamClients } from "../routeBarrel.js";
import { ParticipantCreateTypes } from "../../validation/participant.schema.js";
import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errorHandler/errors.js";
import { transporter } from "../../email/transporters.js";
import { mails } from "../../email/mails.js";

// Throws 403 when the sign-up window is closed. A missing start or end date means no limit on that side
const assertSignupOpen = (event: { signupStarts: Date | null, signupEnds: Date | null }) => {
  const now = new Date();
  if (event.signupStarts && now < event.signupStarts) {
    throw new AppError(403, 'Ilmoittautuminen ei ole vielä alkanut');
  }
  if (event.signupEnds && now > event.signupEnds) {
    throw new AppError(403, 'Ilmoittautuminen on päättynyt');
  }
};

// Form for the public sign-up page. Its fields are not sent while the sign-up window is closed
  // Answers 403 with the reason instead of the form while the sign-up window is closed
export const getSignupForm = async (id: string) => {
  const formWithEvent = await prisma.form.findUnique({ where: { id }, include: { event: true } });
  if (!formWithEvent) throw new AppError(404, 'Form not found');
  const { event, ...form } = formWithEvent;
  assertSignupOpen(event);
  return form;
};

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

      assertSignupOpen(form.event);

      // Orders stay 1…N per form (delete closes gaps), so the count is also the last order
      const count = await tx.participant.count({ where: { formId } });

      // A full event still takes sign-ups as reserves when it has a reserve list
      const max = form.event.maxParticipants;
      const maxReserve = form.event.maxReserveParticipants;
      const isFull = max != null && count >= max;
      if (isFull) {
        if (maxReserve === null) {
          throw new AppError(400, 'Tapahtuma on täynnä');
        }
        if (count >= max + maxReserve) {
          throw new AppError(400, 'Tapahtuma ja varasijat ovat täynnä');
        }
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