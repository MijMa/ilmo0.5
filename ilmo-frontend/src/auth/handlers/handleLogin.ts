
import EmailPassword from "supertokens-auth-react/recipe/emailpassword";
import { schemas } from "src/tests&data/validation/schema"

async function handleLogin(
    // username: string,
    email: string,
    password: string,
    setError: any,
    setSubmitSuccess: React.Dispatch<React.SetStateAction<boolean>>,
    setSubmitFailure: React.Dispatch<React.SetStateAction<boolean>>,
) {
    // Run your own validation first (optional)
    // if (username.trim().length < 3) {
    //     setSubmitFailure(true);
    //     setError("Username must be at least 3 characters long");
    //     return;
    // }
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
            window.location.href = "/";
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