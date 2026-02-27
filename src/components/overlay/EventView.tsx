import { useState } from "react";
import editnappikuva from "assets/images/edit.png";
import closenappikuva from "assets/images/closebutton.png"
import "src/styles/overlay/overlay_eventview.css"
import EventCreationFields from "../formgeneration/EventCreationFields";
import FormButton from "../smallUI/FormButton";
import { handleEditEvent } from "src/handlers/network-handlers/handleEditEvent";
import { tapahtuma } from "src/types/event-types";

interface eventpageprops {
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    currentEventState: tapahtuma;
    setCurrentEventState: React.Dispatch<React.SetStateAction<tapahtuma>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    onUpdate: () => Promise<void>;
}

//Tämmönen kovakoodaus tulis olla lailla kielletty
const EventView: React.FC<eventpageprops> = ({
    setOverlay,
    currentEventState,
    setCurrentEventState,
    currentErrorState,
    setCurrentErrorState,
    onUpdate
}) => {

    const [editToggle, setEditToggle] = useState(false);
    const [disableToggle, setDisableToggle] = useState(true);
    const handleEditClick = () => {
        setEditToggle(!editToggle);
        setDisableToggle(!disableToggle);
    }    
    const link = import.meta.env.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + currentEventState.forms[0].id;

    return (
        <>
            <div className="event-overlay-container-inner">
                <div className="overlay-header-div">
                    <div className="editnappi-container">
                        <p className="nappi-ikonicredit">icon credit: Phoenix Group @flaticon.com</p>
                        <button 
                            className={editToggle ? "editnappi editnappi-toggled" : "editnappi"} 
                            role="button" 
                            onClick={handleEditClick}
                            >
                            <img src={editnappikuva} className="buttonicon-overlay"></img>
                        </button>
                        <header className="event-overlay-instruct">
                            ← muokkaa Arvoja klikkaamalla 
                        </header>
                    </div>
                    <div className="closebutton-container">
                        <p className="nappi-ikonicredit">icon credit: xnimrodx @flaticon.com</p>
                        <button className="close-button" role="button" onClick={() => setOverlay(false)}>
                            <img src={closenappikuva} className="buttonicon-overlay"></img>
                        </button>
                    </div>
                </div>
                <a rel="stylesheet" className="overlay-formlink" href={link}>{link}</a>
                <div className="overlay-eventcreation-container">
                    <EventCreationFields
                        state={currentEventState}
                        setState={setCurrentEventState}
                        errorState={currentErrorState}
                        setErrorState={setCurrentErrorState}
                        editToggle={editToggle}
                        disableToggle={disableToggle}
                        middlepart="overlay"
                    />
                </div>
            </div>
            <div className="overlay-button-spacer">
                <FormButton
                    buttontext="Lähetä"
                    onClick={async () => {
                        if ((Object.entries(currentErrorState).length === 0) === false) {
                            return;
                        }
                        await handleEditEvent(currentEventState);
                        try {
                            //Here's a possibility to invoke loading spinners and such
                            await onUpdate();
                        } catch (err) {
                            console.error("Update failed", err);
                        }
                    }}
                    className="form-button"
                />
            </div>
        </>
    )
}

export default EventView;