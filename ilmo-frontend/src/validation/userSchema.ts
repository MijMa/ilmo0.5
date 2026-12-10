
import { getZodSync } from "./getZodSync";

export async function getSchemas() {
	const z = getZodSync();
	if (!z) return; // ←↑ stuff required for zod to be lazily loaded at runtime

	return {
		usernameSchema: z.string()
			.min(3, "Username must be at least 3 characters long")
			.max(100, "Käyttäjänimi ei voi olla 100 merkkiä pidempi")
			.regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),

		emailSchema: z.email({ pattern: z.regexes.unicodeEmail }),

		passwordSchema: z.string()
			.min(8, "Password must be at least 8 characters long")
			.refine((val: string) => /[A-Z]/.test(val) && /[0-9]/.test(val), {
				message: "Password must contain at least one uppercase letter and one number",
		})
  }
}
