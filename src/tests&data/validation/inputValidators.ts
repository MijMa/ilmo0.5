import { getZodSync } from "./getZodSync";

//A collection of validators for string selection
//These are used by the field value validators of formValidation
export const inputValidators = {
	
    required: (value: string) => {
      const z = getZodSync();
      if (!z) return; // ←↑ stuff required for zod to be lazily loaded at runtime
      //the only case where the value is naturally undefined aka not string is radio buttons, thus the different message
		  return z.string("Valitsethan vaihtoehdon").min(1, "Ethän jätä kenttää tyhjäksi").safeParse(value)
    },

    checkboxrequired: (value: string) => {
      const z = getZodSync();
      if (!z) return;
      return z.literal("true", "Tämä valinta on pakollinen").safeParse(value);
    },

    formRequired: (value: string) => {
      const z = getZodSync();
      if (!z) return;
      return z.string().min(1, "Muista antaa kentälle otsikko").safeParse(value)
    },

    // minLength: (len: number) => (value: string) =>
    //   value.length < len ? `Must be at least ${len} characters` : null,

    // email: (value: string) =>
    //   /\S+@\S+\.\S+/.test(value) ? null : "Invalid email",

    email: (value: string) => {
      const z = getZodSync();
      if (!z) return;
      return z.email({ pattern: z.regexes.unicodeEmail, error: "Syötteen tulee olla sähköpostiosoite" }).safeParse(value);
    }
};