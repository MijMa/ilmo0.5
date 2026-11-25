import "src/styles/pages/ilmoittautuminen.css";
import "src/styles/pages/koti.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import { useState } from "react";
import FormButton from "src/components/smallUI/FormButton";
import { CreateParticipantFields } from "src/components/ilmoittautuminen/CreateParticipantFields";
import { useParams } from "react-router-dom";
import NotFound from "./404";
import InfoPage from "./InfoPage";
import ParticipantsList from "src/components/ilmoittautuminen/ParticipantsList";
import BaseHeader from "src/components/smallUI/Headers";
import { SignUpHero } from "src/components/ilmoittautuminen/SignUpHero";
import { useFetchEventData } from "src/utils/hooks/useFetchEventData";
import { useParticipantSubmit } from "src/utils/hooks/useParticipantSubmit";
import { mapNetworkError } from "src/utils/mapNetworkError";


const Ilmoittautuminen = () => {

    const { formId } = useParams<{ formId: string }>();
    const [errorState, setErrorState] = useState<Record<string, any>>({});
    if (!formId) {
        return <div>Invalid form ID</div>;
    }
    const devmode = import.meta.env.VITE_ENVIRONMENT;

    const {data, participantState, setParticipantState, loading, refetch
    } = useFetchEventData(formId, devmode);
    const {
        requestError,
        hasSignedUp,
        setHasSignedUp,
        hasSubmitted,
        submitAttempts,
        handleSubmit
    } = useParticipantSubmit(participantState, setParticipantState, data?.formData, errorState, refetch);

    if (!data?.formData) {
        return <NotFound/>
    }
    if (loading) {
        return <div>loading</div>
    }
    if (hasSignedUp) {
        return <InfoPage
                headerMessage="Olet ilmoittautunut tapahtumaan" 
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
                                        submitAttempts={submitAttempts}
                                        disabled={false}
                                        titleless={false}
                                    />
                                }
                                <div className="vspacerdiv"></div> 
                                {!loading &&
                                    <FormButton
                                        className="form-button-signup"
                                        buttontext="ilmoittaudu"
                                        onClick={() => {
                                            handleSubmit();
                                        }}
                                    />
                                }
                                <div className="submit-error-container">
                                    {(hasSubmitted === true && (Object.keys(errorState).length > 0)) && <div style={{color: "red"}}>Sorry fam, errors persist</div>}
                                    <div style={{color: "red"}}>{mapNetworkError(requestError)}</div>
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