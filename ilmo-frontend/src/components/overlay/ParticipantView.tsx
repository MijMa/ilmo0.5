import "src/styles/components/overlay/overlay_participantview.css"
import FormButton from "../smallUI/FormButton";
import { useState } from "react";
import { handleEditParticipants } from "src/handlers/network-handlers/handleEditParticipants";
import { Osallistuja } from "src/types/participant-types";
import CreateParticipantsList from "./CreateParticipantsList";
import { Ilmoittautumislomake } from "src/types/form-types";
import { OverlayActionsHeader } from "./OverlayActionsHeader";
import { ConfirmationPopup } from "../smallUI/ConfirmationPopup";
import { handleDeleteParticipant } from "src/handlers/network-handlers/handleDeleteParticipant";
import { config } from "src/envconfig";

interface participantviewprops {
    closeOverlay: () => void;
    updateClickedEvents: () => void;
    currentFormState: Ilmoittautumislomake;
    currentParticipantState: Osallistuja[];
    setCurrentParticipantState: React.Dispatch<React.SetStateAction<Osallistuja[]>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    onUpdate: () => Promise<void>;
    eventName: string;
}

const ParticipantView: React.FC<participantviewprops> = ({ 
        closeOverlay, //update event state to clicked events and close overlay
        updateClickedEvents, //reset clicked events and close
        currentFormState,
        currentParticipantState,
        setCurrentParticipantState,
        currentErrorState,
        setCurrentErrorState,
        onUpdate,
        eventName,
    }) => {

    const [editToggle, setEditToggle] = useState(false);
    const [disableToggle, setDisableToggle] = useState(true); //For name clarity (Are inputs disabled?)
    const handleEditClick = () => {
        setEditToggle(!editToggle);
        setDisableToggle(!disableToggle);
    }
    //Times Lähetä was clicked; field errors show only after the first click, like on the sign-up page
    const [submitAttempts, setSubmitAttempts] = useState<number>(0);
    const [selectedParticipantID, setSelectedParticipantID] = useState<string>();
    const link = config.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + currentFormState.id;
    
    return (
        <>
            <div className="participant-overlay-container-inner">
                <OverlayActionsHeader
                    closeOverlay={() => closeOverlay()}
                    editToggle={editToggle}
                    handleEditClick={handleEditClick}
                    link={link}
                    form={currentFormState}
                    participants={currentParticipantState}
                    eventName={eventName}
                />
                <ConfirmationPopup
                    popupText="Haluatko todella poistaa osallistujan tapahtumasta?"
                    isVisible={!!selectedParticipantID}
                    setPopupVisible={setSelectedParticipantID}
                    hasButtons={true}
                    yesOnclick={async () => {
                        if (!selectedParticipantID) return //Handles null and undefined
                        const participantResponse = await handleDeleteParticipant(
                            selectedParticipantID);
                        if (participantResponse.participants) { //only success returns participants list
                            setCurrentParticipantState(participantResponse.participants);
                        }
                    }}
                />
                <div className="participant-overlay-middle">
                    <CreateParticipantsList
                        currentFormState={currentFormState}
                        currentParticipantState={currentParticipantState}
                        setCurrentParticipantState={setCurrentParticipantState}
                        currentErrorState={currentErrorState}
                        setCurrentErrorState={setCurrentErrorState}
                        disableinputs={disableToggle}
                        submitAttempts={submitAttempts}
                        setSelectedParticipantID={setSelectedParticipantID}
                    />
                </div>
                <div className="overlay-button-spacer">
                    <FormButton
                        className="form-button form-button-green"
                        buttontext="Lähetä"
                        onClick={async () => {
                            setSubmitAttempts(prev => prev + 1);
                            if ((Object.entries(currentErrorState).length === 0) === false) {
                                return;
                            }
                            //should I await this? updates the backend data
                            const editreturn = await handleEditParticipants(currentParticipantState, currentFormState);
                            if (editreturn.success) {
                                try {
                                    setCurrentParticipantState(editreturn.data); //im not sure about this line
                                    //Saved, so hide field errors until the next click
                                    setSubmitAttempts(0);
                                    updateClickedEvents();
                                    //Here's a possibility to invoke loading spinners and such
                                    onUpdate(); //this fetches the frontend event lists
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

export default ParticipantView;