import { useState } from "react";
import "src/styles/overlay/overlay_formview.css"
import CreateEditableFields from "../eventcreation/CreateEditableFields";
import FormButton from "../smallUI/FormButton";
import { handleEditForm } from "src/handlers/network-handlers/handleEditForm";
import { ilmoittautumislomake } from "src/types/form-types";
import { OverlayActionsHeader } from "./OverlayActionsHeader";
import { handleDeleteEvent } from "src/handlers/network-handlers/handleDeleteEvent";

interface formpageprops {
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    currentFormState: ilmoittautumislomake;
    setCurrentFormState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    onUpdate: () => Promise<void>;
}

const FormView: React.FC<formpageprops> = ({
    setOverlay,
    currentFormState,
    setCurrentFormState,
    currentErrorState,
    setCurrentErrorState,
    onUpdate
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
                    setOverlay={setOverlay}
                    editToggle={editToggle}
                    handleEditClick={handleEditClick}
                    handleDeleteFunc={async () => {
                        const deleteResponse = await handleDeleteEvent(currentFormState.eventId);
                        //on successful delete, close entire overlay
                        if (deleteResponse.success === true) setOverlay(false);
                    }}
                    link={link}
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
                        buttontext="Lähetä"
                        onClick={async () => {
                            if ((Object.entries(currentErrorState).length === 0) === false) {
                                return;
                            }
                            const editreturn = await handleEditForm(currentFormState); //Returns success:, can be used for validation
                            if (editreturn.success) {
                                try {
                                    setCurrentFormState(editreturn.data);
                                    //Here's a possibility to invoke loading spinners and such
                                    onUpdate();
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

export default FormView;