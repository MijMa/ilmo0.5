import "src/styles/overlay/overlay_participantview.css"
import editnappikuva from "assets/images/edit.png";
import closenappikuva from "assets/images/closebutton.png"
import FormButton from "../smallUI/FormButton";
import { useState } from "react";
import { handleEditParticipants } from "src/handlers/network-handlers/handleEditParticipants";
import { osallistuja } from "src/types/participant-types";
import CreateParticipantsList from "./CreateParticipantsList";
import { ilmoittautumislomake } from "src/types/form-types";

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
    const [disableToggle, setDisableToggle] = useState(true);
    const handleEditClick = () => {
        setEditToggle(!editToggle);
        setDisableToggle(!disableToggle);
    }
    const [hasSubmitted, setHasSubmitted] = useState<boolean | undefined>(undefined);
    
    return (
        <>
            <div className="participant-overlay-container-inner">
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
                        <header className="form-overlay-title">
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
                <div className="participant-overlay-middle">
                    <CreateParticipantsList
                        currentFormState={currentFormState}
                        participantState={currentParticipantState}
                        setState={setCurrentParticipantState}
                        currentErrorState={currentErrorState}
                        setCurrentErrorState={setCurrentErrorState}
                        disableinputs={disableToggle}
                        hasSubmitted={hasSubmitted}
                        setHasSubmitted={setHasSubmitted}
                    />
                </div>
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
                        className="form-button"
                    />
            </div>
        </>
    )
}

export default ParticipantView;