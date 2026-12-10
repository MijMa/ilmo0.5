import { boolean, z } from "zod";
import { FormBase } from "./form.schema.js";
import { makeOptionalDateSchema, emptyStringToNumberNull, emptyStringToStringNull } from "./helpers.js";

export const EventBase = z.object({
  id: z.string(), //uuid?
  name: z.string().min(1),
  owner: z.string().min(1),
  description: emptyStringToStringNull().optional(),
  place: emptyStringToStringNull().optional(),
  startDate: z.coerce.date(), // parse strings into Date objects upon receiving
  endDate: z.coerce.date(),
  // startDate: z.string().refine(val => !isNaN(Date.parse(val)), {
  //   message: "Invalid start date format",
  // }),
  // endDate: z.string().refine(val => !isNaN(Date.parse(val)), {
  //   message: "Invalid end date format",
  // }),
  maxParticipants: emptyStringToNumberNull(),
  signupStarts: makeOptionalDateSchema(),
  signupEnds: makeOptionalDateSchema(),
  price: z.preprocess(
    //Number(null) would be 0, so nulls are kept as nulls
    value => (value === "" || value === null) ? null : Number(value),
    z.number()
      .nonnegative()
      .refine((value) => Number.isInteger(value * 100), {
        message: "Must have at most 2 decimal places",
      })
      .max(99_999_999.99)
      .nullable(),
  ),
  bannerImgURL: emptyStringToStringNull().optional(),
  hideParticipantNames: z.boolean(),
  maxReserveParticipants: emptyStringToNumberNull().optional(),
  // metaData: z.record(z.string(), z.any()),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),

  forms: z.array(z.lazy(() => FormBase)),
}).strip();
export type EventBaseTypes = z.infer<typeof EventBase>;

//Optionals and other traits are inherited, no need to redeclare
//Just leave out the properties that are not a part of event creation
export const EventCreate = EventBase.pick({
  name: true,
  owner: true,
  description: true,
  place: true,
  startDate: true,
  endDate: true,
  maxParticipants: true,
  signupStarts: true,
  signupEnds: true,
  price: true,
  bannerImgURL: true,
  hideParticipantNames: true,
  maxReserveParticipants: true,
  // metaData: true,
});
export type EventCreateTypes = z.infer<typeof EventCreate>;

//partial - only the provided fields will be updated, all is optional
export const EventUpdate = EventBase.omit({
  createdAt: true,
  updatedAt: true,
  forms: true,
}).strip();
export type EventUpdateTypes = z.infer<typeof EventUpdate>;

//The version of the event object that we give to user clients(non-admin)
  //The nullables are there because the database may contain missing values 
export const EventPublic = z.object({
  id: z.string(),
  name: z.string().min(1),
  // owner: z.string().min(1),
  description: z.string().nullable(),
  place: z.string().nullable(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  maxParticipants: z.number().int().nonnegative().nullable(),
  signupStarts: z.coerce.date().nullable(),
  signupEnds: z.coerce.date().nullable(),
  price: z.number().nonnegative().nullable(),
  bannerImgURL: z.string().nullable(),
  hideParticipantNames: boolean(),
  maxReserveParticipants: z.number().int().nonnegative().nullable(),
  // createdAt: z.coerce.date(),
  // updatedAt: z.coerce.date(),
  // forms: z.array(z.lazy(() => FormBase)),
}).strict();
export type EventPublicTypes = z.infer<typeof EventPublic>;
