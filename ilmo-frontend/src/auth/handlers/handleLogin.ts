
import { getSchemas } from "src/validation/userSchema";
import { config } from "src/envconfig";

async function handleLogin(
    // username: string,
    email: string,
    password: string,
    setError: any,
    setSubmitSuccess: React.Dispatch<React.SetStateAction<boolean>>,
    setSubmitFailure: React.Dispatch<React.SetStateAction<boolean>>,
) {

    const EmailPassword = (await import(
        "supertokens-auth-react/recipe/emailpassword"
    )).default;

    const schemas = await getSchemas()
    const emailParseresult = schemas.emailSchema.safeParse(email);
    if (emailParseresult.error) {
        emailParseresult.error ? setError(emailParseresult.error.issues[0].message) : setError("");
        setSubmitFailure(true);
        return;
    }
    if (password.length < 8) {
        setSubmitFailure(true);
        setError("Password must be at least 8 characters long");
        return;
    }

    try {
        // Call SuperTokens EmailPassword signIn
        const res = await EmailPassword.signIn({
            formFields: [
                // { id: "email", value: username }, // still called "email" internally
                { id: "email", value: email },
                { id: "password", value: password }
            ]
        });

        if (res.status === "OK") {
            // ✅ Logged in — redirect or update UI
            setSubmitSuccess(true);
            window.location.href = config.VITE_FRONTEND_PATH_ADMIN;
        } else if (res.status === "WRONG_CREDENTIALS_ERROR") {
            setSubmitFailure(true);
            setError("Invalid email or password");
        } else {
            setSubmitFailure(true);
            setError("Something went wrong");
        }
    } catch (err) {
        setSubmitFailure(true);
        setError("Network error");
    }
}

export { handleLogin };