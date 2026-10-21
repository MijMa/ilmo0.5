import "src/styles/formcreation/eventcreation.css"

import { useEffect, useState } from "react"
import FormLayoutCreation from "./FormLayoutCreation.tsx"
import "src/styles/formcreation/formcreation.css"
import ConfirmCreation from "./ConfirmCreation.tsx"

import initialEventState from "../../tests&data/initialEventState.ts"
import initialFormState from "../../tests&data/initialFormState.ts"
import InfoMessage from "../smallUI/InfoMessage.tsx"
import ButtonView from "./ButtonView.tsx"
import { Tapahtuma } from "src/types/event-types.ts"
import { Ilmoittautumislomake } from "src/types/form-types.ts"
import EventCreationFields from "./EventCreationFields.tsx"

/* Napista siirtymisen skaalautuvuus pitää olla suhteellinen
    Ensimmäisen elementin kokoon */
const EventCreation = () => {
    const [initEventState, setEventState] = useState<Tapahtuma>(initialEventState);
    const [initFormState, setFormState] = useState<Ilmoittautumislomake>(initialFormState);
    const [errorState, setErrorState] = useState<Record<string, any>>({});
    const [formCreationView, setFCView] = useState(1);
    const [formLink, setFormLink] = useState("");

    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitFailure, setSubmitFailure] = useState(false);

    useEffect(() => {
        const localEventState = localStorage.getItem("eventCreationState");
        const localFormState = localStorage.getItem("formCreationState");
        const localErrorState = localStorage.getItem("errorState");
        if (localEventState !== null && localFormState !== null && localErrorState !== null) {
            const savedEventState = localStorage.getItem("eventCreationState")!;
            const savedFormState = localStorage.getItem("formCreationState")!;
            const savedErrorState = localStorage.getItem("errorState")!;
            setFormState(JSON.parse(savedFormState));
            setEventState(JSON.parse(savedEventState));
            setErrorState(JSON.parse(savedErrorState)); //Remnant, not tested, usable
        }
    }, [])
    
    const renderCreationView = () => {
        switch (formCreationView) {
            case 1:
                return <> 
                    <header className="form-header">Lisää tapahtuma (vaihe 1/2)</header>
                    <EventCreationFields 
                        state={initEventState}
                        setState={setEventState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        editToggle={true}
                        disableToggle={false}
                    />
                </>
            case 2:
                return <>
                    <header className="form-header">Lisää tapahtumakyselyn kentät (vaihe 2/2)</header>
                    <FormLayoutCreation
                        state={initFormState}
                        setState={setFormState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                    />
                </>;
            case 3:
                return <ConfirmCreation formlink={formLink}></ConfirmCreation>
            default:
                return null
        }
    }

    const renderButtonView = () => {
        return(
            <ButtonView 
                formCreationView={formCreationView}
                setFCView={setFCView}
                eventState={initEventState}
                formState={initFormState}
                errorState={errorState}
                setErrorState={setErrorState}
                setSubmitSuccess={setSubmitSuccess}
                setSubmitFailure={setSubmitFailure}
                setFormLink={setFormLink}
            />
        )
    }
    
    return(
        <div className="formcreation-container">
            {submitSuccess && 
                <InfoMessage message={"Form created, YAY"} color="green"/>
            }
            {submitFailure && 
                <InfoMessage message={"Error, couldn't send request"} color="red"/>
            }
            {renderCreationView()}
            <div className="form-controls-container">
                <div className="divider"/>
                    {renderButtonView()}
            </div>
        </div>
    )
}

export default EventCreation;