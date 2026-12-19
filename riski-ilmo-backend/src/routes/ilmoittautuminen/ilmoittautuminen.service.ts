import { broadcastParticipantCount } from "../../util/broadCastParticipantCount.js";
import { streamClients } from "../routeBarrel.js";
import { ParticipantCreateTypes } from "../../validation/participant.schema.js";
import { FormBase, FormBaseTypes } from "../../validation/form.schema.js";
import { prisma } from "../../lib/initprisma.js"
import { AppError } from "../../util/errorHandler/errors.js";
import { transporter } from "../../email/transporters.js";
import { mails } from "../../email/mails.js";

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
      assertOneAnswerPerGroup(FormBase.shape.fields.parse(form.fields), participantData.answers);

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

// Tells if the input a groupedTo path points to has an answer. Paths map like in the frontend's
// processGrouped: "state.fields.2" -> answers[2], "state.fields.2.subFields.0" -> its subFields[0].
// Empty values and unchecked checkboxes ("false") are not answers.
const hasGroupedAnswer = (
  fields: FormBaseTypes["fields"],
  answers: ParticipantCreateTypes["answers"],
  path: string,
) => {
  const match = /^state\.fields\.(\d+)(?:\.subFields\.(\d+))?$/.exec(path);
  if (!match) throw new Error(`Invalid group path: "${path}"`);
  const fieldIndex = Number(match[1]);
  const isSubField = match[2] !== undefined;
  const subFieldIndex = Number(match[2]);

  const field = fields[fieldIndex];
  const answer = answers[fieldIndex];
  const input = isSubField ? field?.subFields[subFieldIndex] : field;
  const value = isSubField ? answer?.subFields[subFieldIndex]?.value : answer?.value;

  if (input?.type === "checkbox" && value === "false") return false;
  return !!value;
};

// Throws 400 when more than one input of a group has an answer
const assertOneAnswerPerGroup = (
  fields: FormBaseTypes["fields"],
  answers: ParticipantCreateTypes["answers"],
) => {
  // Every grouped field lists its whole group in groupedTo, so checking each field covers them all
  const allFields = fields.flatMap((field) => [field, ...field.subFields]);
  for (const { groupedTo } of allFields) {
    const answered = groupedTo.filter((path) => hasGroupedAnswer(fields, answers, path));
    if (answered.length > 1) {
      throw new AppError(400, 'Ryhmitetyistä kentistä voit vastata vain yhteen');
    }
  }
};
