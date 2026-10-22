import { z } from "zod";
import { ParticipantBase } from "./participant.schema.js";

export const FormBase = z.object({
  id: z.string(), //uuid?
  eventId: z.string(), //uuid?
  fields: z.array(
    z.object({
      order: z.number(),
      label: z.union([z.string(), z.array(z.string())]),
      type: z.string(),
      groupNumber: z.number().nullable(),
      groupedTo: z.array(z.string()),
      validators: z.array(z.string()),
      subFields: z.array(
        z.object({
          order: z.number(),
          label: z.union([z.string(), z.array(z.string())]),
          type: z.string(),
          groupNumber: z.number().nullable(),
          groupedTo: z.array(z.string()),
          opens: z.boolean(),
          validators: z.array(z.string()),
        })
      )
    })
  ),
  participants: z.array(z.lazy(() => ParticipantBase)),
}).strip();
export type FormBaseTypes = z.infer<typeof FormBase>;


export const FormCreate = FormBase.pick({
  fields: true,
});
export type FormCreateTypes = z.infer<typeof FormCreate>;

export const FormUpdate = FormBase.omit({
  participants: true,
  eventId: true,
}).strip();
export type FormUpdateTypes = z.infer<typeof FormUpdate>;