import { useState } from "react";
import "src/styles/components/overlay/overlay_formview.css"
import CreateEditableFields from "../eventcreation/formLayoutCreation/editFields/CreateEditableFields";
import FormButton from "../smallUI/FormButton";
import { handleEditForm } from "src/handlers/network-handlers/handleEditForm";
import { Ilmoittautumislomake } from "src/types/form-types";
import { OverlayActionsHeader } from "./OverlayActionsHeader";
import { handleDeleteEvent } from "src/handlers/network-handlers/handleDeleteEvent";
import { Osallistuja } from "src/types/participant-types";

interface formpageprops {
    closeOverlay: () => void;
    clickedEventDelete: () => void;
    updateClickedEvents: () => void;
    currentFormState: Ilmoittautumislomake;
    setCurrentFormState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>;
    currentParticipantState: Osallistuja[];
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    onUpdate: () => Promise<void>;
    eventName: string;
}

const FormView: React.FC<formpageprops> = ({
    closeOverlay, //update event state to clicked events and close overlay
    clickedEventDelete, //delete event from clicked events and close overlay
    updateClickedEvents, //reset clicked events and close
    currentFormState,
    setCurrentFormState,
    currentParticipantState,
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
    const link = import.meta.env.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + currentFormState.id;
    
    return (
        <>
            <div className="form-overlay-container-inner">
                <OverlayActionsHeader
                    closeOverlay={() => closeOverlay()}
                    editToggle={editToggle}
                    handleEditClick={handleEditClick}
                    handleDeleteFunc={async () => {
                        const deleteResponse = await handleDeleteEvent(currentFormState.eventId);
                        //on successful delete, close entire overlay
                        if (deleteResponse.success === true) clickedEventDelete();
                    }}
                    link={link}
                    form={currentFormState}
                    participants={currentParticipantState}
                    eventName={eventName}
                />
                <div className="form-overlay-middle">
                    <CreateEditableFields
                        state={currentFormState}
                        setState={setCurrentFormState}
                        errorState={currentErrorState}
                        setErrorState={setCurrentErrorState}
                        noControls={true}
                        disableinputs={disableToggle}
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
                            const editreturn = await handleEditForm(currentFormState); //Returns success:, can be used for validation
                            if (editreturn.success) {
                                try {
                                    setCurrentFormState(editreturn.data); //im not sure about this line
                                    updateClickedEvents();
                                    //Here's a possibility to invoke loading spinners and such
                                    onUpdate();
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

export default FormView;