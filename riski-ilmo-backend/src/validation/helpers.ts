import { z } from "zod";

export function makeOptionalDateSchema() {
  return z
    .string()
    .transform((val) => {
      // Normalize empty or placeholder values
      if (!val || val.trim() === "" || val.startsWith("--T")) {
        return undefined;
      }

      const d = new Date(val);

      // Invalid date → treat as undefined
      if (isNaN(d.getTime())) {
        return undefined;
      }

      return d;
    })
    .optional();
}
