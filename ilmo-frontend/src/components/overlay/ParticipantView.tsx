import "src/styles/overlay/overlay_participantview.css"
import FormButton from "../smallUI/FormButton";
import { useState } from "react";
import { handleEditParticipants } from "src/handlers/network-handlers/handleEditParticipants";
import { osallistuja } from "src/types/participant-types";
import CreateParticipantsList from "./CreateParticipantsList";
import { ilmoittautumislomake } from "src/types/form-types";
import { OverlayActionsHeader } from "./OverlayActionsHeader";

interface participantviewprops {
    currentFormState: ilmoittautumislomake;
    currentParticipantState: osallistuja[];
    setCurrentParticipantState: React.Dispatch<React.SetStateAction<osallistuja[]>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    onUpdate: () => Promise<void>;
}

const ParticipantView: React.FC<participantviewprops> = ({ 
        currentFormState,
        currentParticipantState,
        setCurrentParticipantState,
        currentErrorState,
        setCurrentErrorState,
        setOverlay,
        onUpdate
    }) => {

    const [editToggle, setEditToggle] = useState(false);
    const [disableToggle, setDisableToggle] = useState(true); //For name clarity (Are inputs disabled?)
    const handleEditClick = () => {
        setEditToggle(!editToggle);
        setDisableToggle(!disableToggle);
    }
    const [hasSubmitted, setHasSubmitted] = useState<boolean | undefined>(undefined);
    
    return (
        <>
            <div className="participant-overlay-container-inner">
                <OverlayActionsHeader
                    setOverlay={setOverlay}
                    editToggle={editToggle}
                    handleEditClick={handleEditClick}
                    noButtons={true}
                />
                <div className="participant-overlay-middle">
                    <CreateParticipantsList
                        currentFormState={currentFormState}
                        currentParticipantState={currentParticipantState}
                        setCurrentParticipantState={setCurrentParticipantState}
                        currentErrorState={currentErrorState}
                        setCurrentErrorState={setCurrentErrorState}
                        disableinputs={disableToggle}
                        hasSubmitted={hasSubmitted}
                        setHasSubmitted={setHasSubmitted}
                    />
                </div>
                <div className="overlay-button-spacer">
                    <FormButton
                        buttontext="Lähetä"
                        onClick={async () => {
                            handleEditParticipants(currentParticipantState, currentFormState);
                            try {
                                //Here's a possibility to invoke loading spinners and such
                                await onUpdate();
                            } catch (err) {
                                console.error("Update failed", err);
                            }
                        }}
                        className="form-button form-button-green"
                    />
                </div>
            </div>
        </>
    )
}

export default ParticipantView;