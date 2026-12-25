import FormButton from 'src/components/smallUI/FormButton';
import { useEffect, useState } from 'react';
import { handleLogin } from 'src/auth/handlers/handleLogin';
import { doesSessionExist } from "supertokens-auth-react/recipe/session";
import { useNavigate } from "react-router-dom";
import InfoMessage from 'src/components/smallUI/InfoMessage';
import { validateEmail, validatePassword } from 'src/validation/userValidation';
import BaseHeader from 'src/components/smallUI/Headers';

import styles from 'src/styles/pages/kirjaudu.module.css';
import "src/styles/components/smallUI/admininput.css"
import "@fontsource/inter/400.css";
import { config } from "src/envconfig";

const Kirjautuminen = () => {
    const navigate = useNavigate();
    // const [username, setUsername] = useState("admin@");
    const [email, setEmail] = useState("admin@admin.fi");
    const [password, setPassword] = useState("StrongPassword123!");
    const [error, setError] = useState("");
    // const [usernameError, setUsernameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const [signinSuccess, setSignInSuccess] = useState(false);
    const [signinFailure, setSignInFailure] = useState(false);

    useEffect(() => {
        async function checkSession() {
            if (await doesSessionExist()) {
                // Redirect to homepage if logged in
                window.location.assign(config.VITE_FRONTEND_PATH_ADMIN);
            }
        }
        checkSession();

    }, [navigate]);

    useEffect(() => {
        const clearOverlay = setTimeout(() => {
            setSignInSuccess(false);
            setSignInFailure(false);
        }, 2700);
        return () => {
            clearTimeout(clearOverlay);
        }
    }, [signinFailure, signinSuccess]);

    return(        
        <div className={styles['kirjaudu-main-container']}>
            {signinFailure && 
                <InfoMessage message={error} color="red"/>
            }
            <InfoMessage message=':}' color='#ff9500'></InfoMessage>

            <BaseHeader/>
            <div className={styles['kirjaudu-page-content']}>
                <div style={{height: "100%"}}/>
                <div className={styles["kirjaudu-title-container"]}>
                    <div className={styles["kirjaudu-title"]}>
                            Kirjaudu sisään
                    </div>
                    <div className={styles["kirjaudu-outer-container"]}>
                        <form className={styles["kirjaudu-inputs-container"]} 
                            onSubmit={(e) => {
                                e.preventDefault(); //Prevent default form submit behaviour while enabling enter press
                                handleLogin(
                                        email,
                                        password,
                                        setError,
                                        setSignInSuccess,
                                        setSignInFailure
                                )
                            }}>
                            {/*<div className='login-input-container'>
                                <label className={"form-label"}>Käyttäjänimi</label>
                                <input
                                    name="login-username"
                                    className={"admin-input"}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onBlur={() => validateUsername(username, setUsernameError)}
                                />
                                <div className='validation-error'>{usernameError}</div>
                            </div> */}
                            <div className={styles['login-input-container']}>
                                <label className={"form-label"}>Email</label>
                                <input
                                    name="login-email"
                                    className={"admin-input"}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onBlur={() => validateEmail(email, setEmailError)}
                                />
                                <div className='validation-error'>{emailError}</div>
                            </div>
                            <div className={styles["login-input-container"]}>
                                <label className={"form-label"}>Salasana</label>
                                <input
                                    name="login-username"
                                    className={"admin-input"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onBlur={() => validatePassword(password, setPasswordError)}
                                />
                                <div className='validation-error'>{passwordError}</div>
                            </div>
                            <div className={styles['login-buttonbox']}>
                                <FormButton 
                                    buttontext='Kirjaudu'
                                    className={'form-button-kirjaudu'}
                                    type='submit'
                                />
                            </div>
                        </form>
                    </div>
                </div>
                <div style={{height: "100%"}}/>
            </div>
        </div>
    );
}

export default Kirjautuminen;