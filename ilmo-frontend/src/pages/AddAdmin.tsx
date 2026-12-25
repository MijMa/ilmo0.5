import 'src/styles/pages/addadmin.css';
import "src/styles/components/smallUI/admininput.css"
import FormButton from 'src/components/smallUI/FormButton';
import { useEffect, useState } from 'react';
import InfoMessage from 'src/components/smallUI/InfoMessage';
import { handleSignUp } from 'src/auth/handlers/handleSignUp';
import { validateEmail, validatePassword } from 'src/validation/userValidation';
import BaseHeader from 'src/components/smallUI/Headers';
import SmallNavbar from 'src/components/smallUI/SmallNavbar';
import { MainLayout } from 'src/components/pageLayout/MainLayout';
import { config } from "src/envconfig";


const AddAdmin = () => {

    // const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    // const [usernameError, setUsernameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [emailError, setEmailError] = useState("");

    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitFailure, setSubmitFailure] = useState(false);

    useEffect(() => {
        const clearOverlay = setTimeout(() => {
            setSubmitSuccess(false);
            setSubmitFailure(false);
        }, 2700);
        return () => {
            clearTimeout(clearOverlay);
        }
    }, [submitSuccess, submitFailure]);
    

    return(
        <>
            {submitSuccess && 
                <InfoMessage message={"New user created, YAY"} color="green"/>
            }
            {submitFailure && 
                <InfoMessage message={"Error: " + error} color="red"/>
            }
            <MainLayout header={<BaseHeader type="base" additionalStyles='baseheader-fading'/>}>
                <SmallNavbar 
                    links={[
                        config.VITE_FRONTEND_PATH_ALLEVENTS,
                        config.VITE_FRONTEND_PATH_USERMANAGEMENT
                    ]}
                    linktexts={["Kaikki tapahtumat", "Käyttäjienhallinta"]}
                />
                <div className='signup-title-container'>
                    <div className="signup-title">
                            Luo uusi käyttäjä
                    </div>
                    <div className="signup-outer-container">
                        {/* <div className='login-usernamebox'>
                            <div className="event-input-container">
                                <label className={"form-label"}>Käyttäjänimi</label>
                                <input
                                    name="username"
                                    className={"admin-input"}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onBlur={() => validateUsername(username, setUsernameError)}
                                />
                                <div className='validation-error'>{usernameError}</div>
                            </div>
                        </div> */}
                        <form className="signup-inputs-container" onSubmit={(e) => {
                            e.preventDefault();
                            handleSignUp(
                                email,
                                password,
                                setError,
                                setSubmitSuccess,
                                setSubmitFailure
                            )
                        }}>
                            <div className='signup-input-container'>
                                <label className={"form-label"}>Sähköpostiosoite</label>
                                <input
                                    name="email"
                                    className={"admin-input"}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onBlur={() => validateEmail(email, setEmailError)}
                                />
                                <div className='validation-error'>{emailError}</div>
                            </div>
                            <div className='signup-input-container'>
                                <label className={"form-label"}>Salasana</label>
                                <input
                                    name="password"
                                    className={"admin-input"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onBlur={() => validatePassword(password, setPasswordError)}
                                />
                                <div className='validation-error'>{passwordError}</div>
                            </div>
                            <div className='signup-buttonbox'>
                                <FormButton 
                                    className="form-button-adduser form-button-green"
                                    buttontext="Lisää käyttäjä"
                                    type="submit"
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </MainLayout>
        </>
    );
}

export default AddAdmin;