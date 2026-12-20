import { z } from "zod";

// The validators an admin can put on a sign-up form field, by the names stored in the field's
// `validators` list. Same rules and messages as the frontend's
// ilmo-frontend/src/validation/inputValidators.ts, so keep the two in sync.
// "formRequired" is left out: it validates the admin's form builder, not participant answers.
export const answerValidators: Record<string, z.ZodType> = {
  required: z.string().min(1, "Ethän jätä kenttää tyhjäksi"),
  checkboxrequired: z.literal("true", "Tämä valinta on pakollinen"),
  email: z.email({ pattern: z.regexes.unicodeEmail, error: "Syötteen tulee olla sähköpostiosoite" }),
};

// Upper limits for public sign-up input, so one request can't store megabytes of text
export const MAX_NAME_LENGTH = 200;
export const MAX_EMAIL_LENGTH = 254; // longest address the email standard allows
export const MAX_ANSWER_LENGTH = 5000; // roomy enough for a textarea answer
