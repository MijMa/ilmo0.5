import { getZodSync } from "./getZodSync";

export const validatorMap = {
	
    required: (value: string) => {
		const { z } = getZodSync();
		return z.string().min(1, "Kenttä ei saa olla tyhjä").safeParse(value)
    },

    formRequired: (value: string) => {
		const { z } = getZodSync();
		return z.string().min(1, "Muista antaa kentälle otsikko").safeParse(value)
    },

    // minLength: (len: number) => (value: string) =>
    //   value.length < len ? `Must be at least ${len} characters` : null,

    // email: (value: string) =>
    //   /\S+@\S+\.\S+/.test(value) ? null : "Invalid email",
};