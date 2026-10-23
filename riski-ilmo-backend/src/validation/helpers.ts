import { z } from "zod";

//For handling invalid or empty date submissions on the backend
export function makeOptionalDateSchema() {
  return z
    .string()
    .transform((val) => {
      // Normalize empty or placeholder values
      if (!val || val.trim() === "" || val.startsWith("--T")) {
        return undefined; //Note, prisma turns undefined into null
      }

      const d = new Date(val);

      // Invalid date → treat as undefined
      if (isNaN(d.getTime())) {
        return undefined; //Note, prisma turns undefined into null
      }

      return d;
    })
    .optional();
}

//For turning empty strings to nulls and validating them as positive nubers
export const emptyStringToNumberNull = () => {
 return z.preprocess(
  value => value === "" ? null : value,
  z.number().int().nonnegative().nullable())
};

export const emptyStringToStringNull = () => {
 return z.preprocess(
  value => value === "" ? null : value,
  z.string().nullable())
};