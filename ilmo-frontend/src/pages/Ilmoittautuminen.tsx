import "src/styles/ilmoittautuminen.css";
import "src/styles/smallUI/admininput.css"
import "src/styles/formcreation/eventcreation.css"
import "src/styles/koti.css";
import "src/styles/smallUI/forminput.css"
import "src/styles/smallUI/labels.css"
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import { useState } from "react";
import FormButton from "src/components/smallUI/FormButton";
import { CreateParticipantFields } from "src/components/ilmoittautuminen/CreateParticipantFields";
import { handleCreateSignup } from "src/handlers/network-handlers/handleCreateSignup";
import { useParams } from "react-router-dom";
import NotFound from "./404";
import InfoPage from "./InfoPage";
import ParticipantsList from "src/components/ilmoittautuminen/ParticipantsList";
import BaseHeader from "src/components/smallUI/Headers";
import { SignUpHero } from "src/components/ilmoittautuminen/SignUpHero";
import { useFetchEventData } from "src/utils/hooks/useFetchEventData";


const Ilmoittautuminen = () => {

    const { formId } = useParams<{ formId: string }>();

    const [requestSuccess, setRequestSuccess] = useState<boolean | null>(null);
    //Has the user successfully signed up?
    const [hasSignedUp, setHasSignedUp] = useState<boolean>(false);
    //Has the user tried to submit the form?
    const [hasSubmitted, setHasSubmitted] = useState<boolean | undefined>(undefined);
    const [errorState, setErrorState] = useState<Record<string, any>>({});

    if (!formId) {
        return <div>Invalid form ID</div>;
    }
    const devmode = import.meta.env.VITE_ENVIRONMENT;
    const {data, setData, participantState, setParticipantState, loading, error} = useFetchEventData(formId, devmode);


    if (loading) {
        return <div>loading</div>
    }
    if (!data?.formData) {
        return <NotFound/>
    }
    if (hasSignedUp) {
        return <InfoPage
                headerMessage="Olet ilmoittautunut tapahtumaan" 
                text1="Takaisin ilmoittautumislomakkeelle"
                buttontext="Takaisin ilmoittautumislomakkeelle"
                buttonOnClick={() => setHasSignedUp(false)}
            />
    }
    if (data.participantCount[0] !== null && data.participantCount[1] !== null  
        && data.participantCount[0] >= data.participantCount[1]) {
        return <InfoPage
            headerMessage="Error: The event is full"
            text1="Tapahtuma on saavuttanut täyden osallistujamäärän"
            />
    }
    /* I want to also add a infomessage (on submit?) that says network error in case backend is borked */

    return (
        (data !== null && (data.formData !== null) && (data.eventData !== null)) ?
            <main className="main-container-signup">
                <BaseHeader type="minimal"/>
                <div className="content-card-signup">
                    <div className="inner-container-signup">
                        <SignUpHero
                            event={data?.eventData}
                            participantCount={data.participantCount}
                        />
                        <div className="form-23-container">
                            <section className="form-container-signup"> {/* Pitäiskö tässä olla form tagi? TODO */}
                                {!loading && 
                                    <CreateParticipantFields 
                                        formState={data?.formData}
                                        participantState={participantState}
                                        setState={setParticipantState}
                                        errorState={errorState}
                                        setErrorState={setErrorState}
                                        hasSubmitted={hasSubmitted}
                                        setHasSubmitted={setHasSubmitted}
                                        disabled={false}
                                        titleless={false}
                                    />
                                }
                                <div className="vspacerdiv"></div> 
                                {!loading &&
                                    <FormButton
                                        buttontext="ilmoittaudu"
                                        onClick={async () => {
                                            setHasSubmitted(!hasSubmitted)
                                            if ((Object.entries(errorState).length === 0) === false) {
                                                setRequestSuccess(false);
                                                return; // fast return if errors exist
                                            }
                                            await handleCreateSignup(
                                                data.formData!,
                                                participantState,
                                                setHasSignedUp,
                                                setRequestSuccess,
                                            )
                                        }}
                                        className="form-button-signup"
                                    />
                                }
                                <div className="submit-error-container">
                                    {(requestSuccess === false && (Object.keys(errorState).length > 0)) && <div style={{color: "red"}}>Sorry fam, errors persist</div>}
                                    {(requestSuccess === false) && <div style={{color: "red"}}>Network error?</div>}
                                </div>
                            </section>
                            {!loading && <ParticipantsList 
                                participants={data.participantNames} 
                                participantCount={data.participantCount}
                                />
                            }
                        </div>
                    </div>
                </div>
            </main>
            :
            <main>Something unexpected happened</main>
    )
}

export default Ilmoittautuminen;