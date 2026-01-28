import EmailPassword from "supertokens-auth-react/recipe/emailpassword";
import Session from "supertokens-auth-react/recipe/session";
import { schemas } from "src/tests&data/validation/schema";
import axios from "axios";

const backendURI = import.meta.env.VITE_BACKEND_URL;

export async function handleSignUp(
    //comments are remnants of a custom 3 field signUp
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
    if (password.length < 8) {
        setSubmitFailure(true);
        setError("Password must be at least 8 characters long");
        return;
    }
    if(!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        setSubmitFailure(true);
        setError("Password must contain at least one uppercase letter and one number")
        return;
    }
    const emailParseresult = schemas.emailSchema.safeParse(email);
    if (emailParseresult.error) {
        emailParseresult.error ? setError(emailParseresult.error.issues[0].message) : setError("");
        setSubmitFailure(true);
        return;
    }
    
    try {
        const payload = await Session.getAccessTokenPayloadSecurely();
        const tenantId = payload.tenantId;
        const response = await axios.post(backendURI + "/admin/signup", 
            {
                tenantId: tenantId,
                email: email,
                password: password,
            },
            {
                timeout: 500 ,
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true,
            }
        )
        // Call SuperTokens EmailPassword signIn
        // const res = await EmailPassword.signUp({
        //     formFields: [
        //         { id: "email", value: email },
        //         { id: "password", value: password },
                //Remnants of when I wanted 3 fields, username, password and email
                //Hopefully still gets implemented so users can have organization names/flairs in admin page
                // { id: "emailAddress", value: email }
                // { id: "email", value: username },
        //     ]
        // });

        if (response.data.status === "EMAIL_ALREADY_EXISTS_ERROR") {
            setError("Email already in use");
            setSubmitFailure(true);
        } else if (response.data.status === "OK") {
            setSubmitSuccess(true);
        }
        // else if (res.status === "FIELD_ERROR") {
        //     setSubmitFailure(true);
        //     setError(res.formFields[0].error);
        // //Not implemented
        // } else if (res.status === "SIGN_UP_NOT_ALLOWED") {
        //     setError("Sign-ups are currently disabled");
        //     setSubmitFailure(true);
        // }
        } catch (err) {
            console.error(err);
            setSubmitFailure(true);
            setError("Network error", err);
        }
}
