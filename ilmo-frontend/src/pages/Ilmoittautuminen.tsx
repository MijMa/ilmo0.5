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
import { formatFinnishDate } from "src/utils/formatFinnishDate";
import { config } from "src/envconfig";


const Ilmoittautuminen = () => {

    const { formId } = useParams<{ formId: string }>();
    const [errorState, setErrorState] = useState<Record<string, any>>({});
    if (!formId) {
        return <div>Invalid form ID</div>;
    }
    const devmode = config.VITE_ENVIRONMENT;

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

    // Loading view only on the first load; a refetch after signing up keeps the current view
    if (loading && !data) {
        return (
            <main className="main-container-signup">
                <BaseHeader type="minimal"/>
                <div className="content-card-signup">
                    <p className="signup-loading" role="status">Ladataan...</p>
                </div>
            </main>
        )
    }
    // The backend didn't send the form, e.g. because sign-up is closed: show its reason
    if (data?.formError && data.formError.status !== 404) {
        const event = data.eventData;
        return <InfoPage
            headerMessage={mapNetworkError(data.formError) ?? "Lomakkeen lataaminen epäonnistui"}
            text1={event?.signupStarts && event.signupEnds
                ? "Ilmoittautumisaika: " + formatFinnishDate(event.signupStarts)
                    + " - " + formatFinnishDate(event.signupEnds)
                : undefined}
        />
    }
    if (!data?.formData) {
        return <NotFound/>
    }
    const counts = data.participantCount; // null if the counts couldn't be fetched
    const max = counts?.maxParticipants ?? null;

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
    // Same checks as the backend's sign-up, each count against its own limit
    if (counts && max !== null && counts.participants >= max) {
        if (counts.maxReserveParticipants === null) {
            return <InfoPage
                headerMessage="Error: The event is full"
                text1="Tapahtuma on saavuttanut täyden osallistujamäärän"
                />
        }
        if (counts.reserveParticipants >= counts.maxReserveParticipants) {
            return <InfoPage
                headerMessage="Error: The event is full"
                text1="Pahoitteluni, tapahtuman osallistujapaikat ja varasijat ovat täynnä"
                />
        }
    }
    /* I want to also add a infomessage (on submit?) that says network error in case backend is borked */

    // One message under the button: the form's own errors first, otherwise the request's
    const submitError = (hasSubmitted && Object.keys(errorState).length > 0)
        ? "Tarkista punaisella merkityt kentät"
        : mapNetworkError(requestError);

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
                                    {submitError && <div style={{color: "red"}}>{submitError}</div>}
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