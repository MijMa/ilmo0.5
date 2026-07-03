import "src/styles/overlay/overlay_eventview.css"
import { useState } from "react";
import { OverlayActionsHeader } from "src/components/overlay/OverlayActionsHeader"
import EventCreationFields from "../eventcreation/EventCreationFields";
import FormButton from "../smallUI/FormButton";
import { handleEditEvent } from "src/handlers/network-handlers/handleEditEvent";
import { tapahtuma } from "src/types/event-types";
import { handleDeleteEvent } from "src/handlers/network-handlers/handleDeleteEvent";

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
        setDisableToggle(!disableToggle); //For name clarity (Are inputs disabled?)
    }    
    const link = import.meta.env.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + currentEventState.forms[0].id;

    return (
        <>
            <div className="event-overlay-container-inner">
                <OverlayActionsHeader
                    setOverlay={setOverlay}
                    editToggle={editToggle}
                    handleEditClick={handleEditClick}
                    //This is creating a new function and passing it to be invoked later
                    handleDeleteFunc={async () => {
                        const deleteResponse = await handleDeleteEvent(currentEventState.id);
                        //on successful delete, close entire overlay
                        if (deleteResponse.success === true) setOverlay(false);
                    }}
                    link={link}
                />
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
                <div className="overlay-button-spacer">
                    <FormButton
                        buttontext="Lähetä"
                        onClick={async () => {
                            if ((Object.entries(currentErrorState).length === 0) === false) {
                                return;
                            }
                            const eventEditReturn = await handleEditEvent(currentEventState);
                            if (eventEditReturn.success) {
                                try {
                                    setCurrentEventState(eventEditReturn.data)
                                    //Here's a possibility to invoke loading spinners and such
                                    onUpdate(); //Note that there's no await
                                } catch (err) {
                                    console.error("Update failed", err);
                                }
                            }
                        }}
                        className="form-button form-button-green"
                    />
                </div>
            </div>
        </>
    )
}

export default EventView;