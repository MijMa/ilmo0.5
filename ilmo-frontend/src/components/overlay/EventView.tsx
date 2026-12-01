import "src/styles/components/overlay/overlay_eventview.css"
import { useState } from "react";
import { OverlayActionsHeader } from "src/components/overlay/OverlayActionsHeader"
import EventCreationFields from "../eventcreation/eventCreationFields/EventCreationFields";
import FormButton from "../smallUI/FormButton";
import { handleEditEvent } from "src/handlers/network-handlers/handleEditEvent";
import { Tapahtuma } from "src/types/event-types";
import { handleDeleteEvent } from "src/handlers/network-handlers/handleDeleteEvent";
import { Osallistuja } from "src/types/participant-types";
import { Ilmoittautumislomake } from "src/types/form-types";

interface eventpageprops {
    closeOverlay: () => void;
    clickedEventDelete: () => void;
    updateClickedEvents: () => void;
    currentEventState: Tapahtuma;
    setCurrentEventState: React.Dispatch<React.SetStateAction<Tapahtuma>>;
    currentFormState: Ilmoittautumislomake;
    currentParticipantState: Osallistuja[];
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    currentFormID: string;
    onUpdate: () => Promise<void>;
}

//Tämmönen kovakoodaus tulis olla lailla kielletty
const EventView: React.FC<eventpageprops> = ({
    closeOverlay, //update event state to clicked events and close overlay
    clickedEventDelete, //delete event from clicked events and close overlay
    updateClickedEvents, //reset clicked events and close
    currentEventState,
    setCurrentEventState,
    currentFormState,
    currentParticipantState,
    currentErrorState,
    setCurrentErrorState,
    currentFormID,
    onUpdate,
}) => {

    const [editToggle, setEditToggle] = useState(false);
    const [disableToggle, setDisableToggle] = useState(true);
    const handleEditClick = () => {
        setEditToggle(!editToggle);
        setDisableToggle(!disableToggle); //For name clarity (Are inputs disabled?)
    }    
    const link = import.meta.env.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + currentFormID;

    return (
        <>
            <div className="event-overlay-container-inner">
                <OverlayActionsHeader
                    closeOverlay={() => closeOverlay()}
                    editToggle={editToggle}
                    handleEditClick={handleEditClick}
                    //This is creating a new function and passing it to be invoked later
                    handleDeleteFunc={async () => {
                        const deleteResponse = await handleDeleteEvent(currentEventState.id);
                        //on successful delete, close entire overlay(and delete current clickedEvent)
                        if (deleteResponse.success === true) clickedEventDelete();
                    }}
                    link={link}
                    form={currentFormState}
                    participants={currentParticipantState}
                    eventName={currentEventState.name}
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
                        className="form-button form-button-green"
                        buttontext="Lähetä"
                        onClick={async () => {
                            if ((Object.entries(currentErrorState).length === 0) === false) {
                                return;
                            }
                            const eventEditReturn = await handleEditEvent(currentEventState);
                            if (eventEditReturn.success) {
                                try {
                                    setCurrentEventState(eventEditReturn.data); //im not sure about this line, artifact?
                                    updateClickedEvents();
                                    //Here's a possibility to invoke loading spinners and such
                                    onUpdate(); //Note that there's no await
                                } catch (err) {
                                    console.error("Update failed", err);
                                }
                            }
                        }}
                    />
                </div>
            </div>
        </>
    )
}

export default EventView;