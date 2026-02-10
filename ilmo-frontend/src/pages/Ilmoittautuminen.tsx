import "src/styles/ilmoittautuminen.css";
import "src/styles/smallUI/forminput.css"
import "src/styles/formcreation/eventcreation.css"
import "src/styles/koti.css";

import { useEffect, useState } from "react";
import FormButton from "src/components/smallUI/FormButton";
import { CreateParticipantFields } from "src/components/ilmoittautuminen/CreateParticipantFields";
import { handleCreateSignup } from "src/handlers/network-handlers/handleCreateSignup";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import { handleFetchForm } from "src/handlers/network-handlers/fetch/handleFetchForm";
import { useParams } from "react-router-dom";
import NotFound from "./404";
import InfoPage from "./InfoPage";
import initialFormState from "src/tests&data/initialFormState"
import { emptyParticipant } from "src/tests&data/participantobj";
import ParticipantsList from "src/components/ilmoittautuminen/ParticipantsList";
import { handleFetchNames } from "src/handlers/network-handlers/fetch/handleFetchNames";
import initParticipant from "src/components/ilmoittautuminen/initialParticipantState";
import { formToParticipant } from "src/utils/formToParticipant";
import { handleFetchParticipantCount } from "src/handlers/network-handlers/fetch/handleFetchParticipantCount";
import { handleFetchSignupEvent } from "src/handlers/network-handlers/fetch/handleFetchSignupEvent";
import { establishpantCountStream } from "src/handlers/network-handlers/stream/setStreamParticipants";
import BaseHeader from "src/components/smallUI/Header";
import { emptyEvent } from "src/tests&data/eventobj";
import { tapahtuma } from "src/types/event-types";
import aurinkoURL from "assets/images/mun_aurinko.png"



const Ilmoittautuminen = () => {

    const emptyFormState = window.structuredClone(initialFormState);
    const emptyParticipantState = window.structuredClone(emptyParticipant);
    const { formId } = useParams<{ formId: string }>();

    //Loading might need a timeout or something, for the case when backend does not find the requested form and fails on request.
        //Othervice the page just says "loading" forever
    const [loading, setLoading] = useState<boolean>(true);
    const [event, setEvent] = useState<tapahtuma | null>(null);
    const [form, setForm] = useState<ilmoittautumislomake | null>(null);
    const [requestSuccess, setRequestSuccess] = useState<boolean | null>(null);
    const [hasSignedUp, setHasSignedUp] = useState<boolean>(false);
    //Participantstate has to be a list for CreateViewParticipant
    const [participantState, setParticipantState] = useState<osallistuja>(emptyParticipantState);
    const [participantsList, setParticipantsList] = useState<{ name: string }[] | null>([]);
    const [participantCount, setParticipantCount] = useState<(number | null)[]>([null, null]);
    const [errorState, setErrorState] = useState<Record<string, any>>({});


    const fetchData = async () => {
        //This enables the page to load in local dev without backend, just type in any nonexisting form id in URL
        if (import.meta.env.VITE_ENVIRONMENT === "localdev") {
            setEvent(emptyEvent);
            setForm(emptyFormState);
            setParticipantState(initParticipant);
            setParticipantsList([]);
            setLoading(false);
            return;
        }
        if (formId) {
            const [eventData, formData, participantCount, participants] = await Promise.all([
                handleFetchSignupEvent(formId),
                handleFetchForm(formId),
                handleFetchParticipantCount(formId),
                handleFetchNames(formId),
            ]);
            setEvent(eventData);
            setForm(formData);
            (formData && formData.id) && establishpantCountStream(formData.id, setParticipantCount);
            setParticipantsList(participants);
            setParticipantCount(participantCount);

            //Tämä rivi ↓ on participant objektin lähde
            // -Tää funktio ottaa formin mut se ei kopioi formista muuta kuin fieldsin ja heittää sen
            //  tyhjään participantstate olioon nimellä participants
            //  --Tyhmä rakenne heittää turhaan pois formIDn jota pitää sit lisäillä, refaktor later jne
                    //Ylimääräset funktiot util folderissa TODO  understand and refactor exess
                    // functions found in /util
            formData && setParticipantState(formToParticipant(formData)); //Formiin läpsäistään answers property, fields pois

            setLoading(false);
        } else {
            setForm(null)
        }
    }

    //Fetching the form in question, as well as the participants list
	useEffect(() => {
		fetchData();
    }, []);


    if (loading) {
        return <div>loading</div>
    }
    if (!form) {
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
    if (participantCount[0] !== null && participantCount[1] !== null  
        && participantCount[0] >= participantCount[1]) {
        return <InfoPage 
            headerMessage="Error: The event is full"
            text1="Tapahtuma on saavuttanut täyden osallistujamäärän"
            />
    }


    return (
        (form) ?
            <>
                <BaseHeader/>
                <div className="main-container-signup">
                    <div className={"event-container-signup"}>
                        <meta name="viewport" content="width=device-width, initial-scale=1" />
                        <img src={aurinkoURL} className="ilmokuva"></img>
                        <header className="ilmoittautuminen-header">
                            {event?.name}
                            <span className="participantnumber">
                                {participantCount ? (participantCount[0] + "/" + participantCount[1]) : ""}
                            </span>
                        </header>
                        <p className="ilmoittautuminen-infotext">
                            {event?.description}
                            <br/>
                            <br/>
                            {event?.place}
                            <br/>
                            {Number(event?.price).toFixed(2)} €
                        </p>
                    </div>
                    <div className="form-container-signup">
                        {!loading && 
                            <CreateParticipantFields 
                                formState={form}
                                participantState={participantState}
                                setState={setParticipantState}
                                errorState={errorState}
                                setErrorState={setErrorState}
                                disabled={false}
                                titleless={false}
                            />
                        }
                        <div className="vspacerdiv"></div> 
                        {!loading &&
                            <FormButton
                                buttontext="Lähetä"
                                onClick={async () => {
                                    if ((Object.entries(errorState).length === 0) === false) {
                                        return;
                                    }
                                    await handleCreateSignup(
                                        form,
                                        participantState,
                                        setHasSignedUp,
                                        setRequestSuccess,
                                    )
                                }}
                                className="form-button"
                            />
                        }
                        {(requestSuccess === false) && <div style={{color: "red"}}>no success</div>}
                    </div>
                </div>
                {!loading && <ParticipantsList participants={participantsList}/>}
            </>
            :
            <div>Something unexpected happened</div>
    )
}

export default Ilmoittautuminen;