import z from "zod";

// returns something like
// {
//   success: false,
//   error: ZodError
// }
export const stringRequired = (givenvalue: string, errors: string[]): string | undefined => {
    const result = z.string().min(1, "Kenttä ei saa olla tyhjä").safeParse(givenvalue);
    if (result.success === false) {
        return(result.error.issues[0].message);
    }
    else return;
}