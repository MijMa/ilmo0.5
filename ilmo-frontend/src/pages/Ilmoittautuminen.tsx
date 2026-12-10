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
        signedUpOrder,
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
    const [count, max] = data.participantCount;
    const maxReserve = data.eventData?.maxReserveParticipants ?? null; // null = no reserve list

    if (hasSignedUp) {
        // Places past the max are reserves: order 12 with max 10 is reserve 2
        const reservePosition = max !== null && signedUpOrder !== null && signedUpOrder > max
            ? signedUpOrder - max
            : null;
        return reservePosition === null
            ? <InfoPage
                headerMessage="Olet ilmoittautunut tapahtumaan"
                buttontext="Takaisin ilmoittautumislomakkeelle"
                buttonOnClick={() => setHasSignedUp(false)}
            />
            : <InfoPage
                headerMessage="Olet ilmoittautunut varasijalle"
                text1={"Olet varasijalla " + reservePosition + "."}
                text2="Jos sinulle vapautuu paikka, saat siitä tiedon sähköpostilla."
                buttontext="Takaisin ilmoittautumislomakkeelle"
                buttonOnClick={() => setHasSignedUp(false)}
            />
    }
    // Same checks as the backend's sign-up
    if (count !== null && max !== null && count >= max) {
        if (maxReserve === null) {
            return <InfoPage
                headerMessage="Error: The event is full"
                text1="Tapahtuma on saavuttanut täyden osallistujamäärän"
                />
        }
        if (count >= max + maxReserve) {
            return <InfoPage
                headerMessage="Error: The event is full"
                text1="Pahoitteluni, tapahtuman osallistujapaikat ja varasijat ovat täynnä"
                />
        }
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
                                maxReserveParticipants={maxReserve}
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