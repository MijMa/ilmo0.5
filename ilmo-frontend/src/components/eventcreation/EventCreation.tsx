import "src/styles/components/formcreation/eventcreation.css"

import { useState } from "react"
import FormLayoutCreation from "./formLayoutCreation/FormLayoutCreation.tsx"
import "src/styles/components/formcreation/formcreation.css"
import ConfirmCreation from "./confirmCreation/ConfirmCreation.tsx"

import initialEventState from "../../tests&data/initialEventState.ts"
import initialFormState from "../../tests&data/initialFormState.ts"
import InfoMessage from "../smallUI/InfoMessage.tsx"
import ButtonView from "./ButtonView.tsx"
import { Tapahtuma } from "src/types/event-types.ts"
import { Ilmoittautumislomake } from "src/types/form-types.ts"
import EventCreationFields from "./eventCreationFields/EventCreationFields.tsx"

/* Napista siirtymisen skaalautuvuus pitää olla suhteellinen
    Ensimmäisen elementin kokoon */
const EventCreation = () => {
    //The draft saved by "Seuraava" is read before the first render, because the date inputs
    // fill their fields only once, on mount. Without a full draft the defaults are used.
    const [saved] = useState(() => {
        const localEventState = localStorage.getItem("eventCreationState");
        const localFormState = localStorage.getItem("formCreationState");
        const localErrorState = localStorage.getItem("errorState");
        if (localEventState === null || localFormState === null || localErrorState === null) {
            return null;
        }
        return {
            event: JSON.parse(localEventState),
            form: JSON.parse(localFormState),
            errors: JSON.parse(localErrorState), //Remnant, not tested, usable
        };
    });

    const [initEventState, setEventState] = useState<Tapahtuma>(saved?.event ?? initialEventState);
    const [initFormState, setFormState] = useState<Ilmoittautumislomake>(saved?.form ?? initialFormState);
    const [errorState, setErrorState] = useState<Record<string, any>>(saved?.errors ?? {});
    const [formCreationView, setFCView] = useState(1);
    const [formLink, setFormLink] = useState("");

    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitFailure, setSubmitFailure] = useState(false);

    return(
        <>
            <div className="mainitem">
                {formCreationView === 1 && <header
                    className="mainitem-otsikko">Lisää tapahtuma (vaihe 1/2)
                </header>}
                {formCreationView === 2 && <header
                    className="mainitem-otsikko">Lisää tapahtumakyselyn kentät (vaihe 2/2)
                </header>}
                {formCreationView === 3 && <header
                    className="mainitem-otsikko">Valmista tuli!
                </header>}
                <div className="formcreation-container">
                    {submitSuccess && <InfoMessage message={"Form created, YAY"} color="green"/>}
                    {submitFailure && <InfoMessage message={"Error, couldn't send request"} color="red"/>}

                    {formCreationView === 1 && <>
                        <EventCreationFields
                            state={initEventState}
                            setState={setEventState}
                            errorState={errorState}
                            setErrorState={setErrorState}
                            disableToggle={false}
                        />
                    </>}
                    {formCreationView === 2 && <>
                        <FormLayoutCreation
                            state={initFormState}
                            setState={setFormState}
                            errorState={errorState}
                            setErrorState={setErrorState}
                        />
                    </>}
                    {formCreationView === 3 && <ConfirmCreation formlink={formLink}/>}

                    <div className="form-controls-container">
                        <div className="divider"/>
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
                    </div>
                </div>
            </div>
        </>
    )
}

export default EventCreation;