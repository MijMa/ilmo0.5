import { z } from "zod";
import { MAX_ANSWER_LENGTH, MAX_EMAIL_LENGTH, MAX_NAME_LENGTH } from "./answer.schema.js";

export const ParticipantBase = z.object({
  id: z.string(),
  formId: z.string(), //uuid?
  name: z.string().min(1).max(MAX_NAME_LENGTH),
  userEmail: z.email({ pattern: z.regexes.unicodeEmail }).max(MAX_EMAIL_LENGTH),
  hasAttended: z.boolean(),
  createdAt: z.coerce.date(),
  order: z.number().int(),
  answers: z.array(
    z.object({
      order: z.number(),
      value: z.string().max(MAX_ANSWER_LENGTH), //Values can come as empty strings [""] = truthy
      subFields: z.array(
        z.object({
          order: z.number(),
          value: z.string().max(MAX_ANSWER_LENGTH),
        })
      )
    })
  )
}).strip();
export type ParticipantTypes = z.infer<typeof ParticipantBase>;

//hasAttended is left out (and stripped) so a public sign-up can't mark itself as attended
export const ParticipantCreate = ParticipantBase.pick({
    formId: true,
    name: true,
    userEmail: true,
    answers: true
}).strip();
export type ParticipantCreateTypes = z.infer<typeof ParticipantCreate>;

//createdAt and order are omitted (and stripped) so updates can't change a participant's place in the sign-up queue
export const ParticipantUpdateMany = ParticipantBase.omit({ createdAt: true, order: true }).partial().array();
export type ParticipantUpdateManyTypes = z.infer<typeof ParticipantUpdateMany>;
// export const ParticipantUpdate = ParticipantBase.partial();
// export type ParticipantUpdateTypes = z.infer<typeof ParticipantUpdate>;

export const ParticipantEnroll = ParticipantBase.pick({hasAttended: true}).strip();
export type ParticipantEnrollTypes = z.infer<typeof ParticipantEnroll>;