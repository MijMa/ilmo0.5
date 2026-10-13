import { getSchemas } from "src/tests&data/validation/userSchema"

//Used for adding admins, not part of default validatorMap structure
export const validateUsername = async (
  value: string,
  setError: React.Dispatch<React.SetStateAction<string>>
): Promise<void> => {

  const schemas = await getSchemas()
  if (!schemas) return; //If we can't get validators, we won't even try
  const result = schemas.usernameSchema.safeParse(value);
  result.error ? setError(result.error.issues[0].message) : setError("");
};
export const validatePassword = async (
    value: string,
    setError: React.Dispatch<React.SetStateAction<string>>
): Promise<void> => {
    const schemas = await getSchemas();
    if (!schemas) return;
    const result = schemas.passwordSchema.safeParse(value);
    result.error ? setError(result.error.issues[0].message) : setError("");
};
//Used by kirjautuminen and adding admins, not part of default validatorMap structure
export const validateEmail = async (
    value: string,
    setError: React.Dispatch<React.SetStateAction<string>>
): Promise<void> => {
    const schemas = await getSchemas();
    if (!schemas) return;
    const result = schemas.emailSchema.safeParse(value);
    result.error ? setError(result.error.issues[0].message) : setError("");
};
