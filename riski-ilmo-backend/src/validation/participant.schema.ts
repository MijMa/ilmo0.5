import { z } from "zod";

export const ParticipantBase = z.object({
  id: z.string(),
  formId: z.string(), //uuid?
  name: z.string().min(1),
  userEmail: z.email({ pattern: z.regexes.unicodeEmail }),
  hasAttended: z.boolean(),
  answers: z.array(
    z.object({
      order: z.number(),
      value: z.string(), //Values can come as empty strings [""] = truthy
      subFields: z.array(
        z.object({
          order: z.number(),
          value: z.string(),
        })
      )
    })
  )
}).strip();
export type ParticipantTypes = z.infer<typeof ParticipantBase>;

export const ParticipantCreate = ParticipantBase.pick({
    formId: true,
    name: true,
    userEmail: true,
    hasAttended: true,
    answers: true
}).strip();
export type ParticipantCreateTypes = z.infer<typeof ParticipantCreate>;

export const ParticipantUpdateMany = ParticipantBase.partial().array();
export type ParticipantUpdateManyTypes = z.infer<typeof ParticipantUpdateMany>;
// export const ParticipantUpdate = ParticipantBase.partial();
// export type ParticipantUpdateTypes = z.infer<typeof ParticipantUpdate>;

export const ParticipantEnroll = ParticipantBase.pick({hasAttended: true}).strip();
export type ParticipantEnrollTypes = z.infer<typeof ParticipantEnroll>;