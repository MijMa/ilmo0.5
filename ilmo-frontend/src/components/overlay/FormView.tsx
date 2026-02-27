import { useState } from "react";
import editnappikuva from "assets/images/edit.png";
import closenappikuva from "assets/images/closebutton.png"
import "src/styles/overlay/overlay_formview.css"
import CreateEditableFields from "../formgeneration/CreateEditableFields";
import FormButton from "../smallUI/FormButton";
import { handleEditForm } from "src/handlers/network-handlers/handleEditForm";
import { ilmoittautumislomake } from "src/types/form-types";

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
    const [disableToggle, setDisableToggle] = useState(true);
    const handleEditClick = () => {
        setEditToggle(!editToggle);
        setDisableToggle(!disableToggle);
    }
    const link = import.meta.env.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + currentFormState.id;
    
    return (
        <>
            <div className="form-overlay-container-inner">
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
                <div className="form-overlay-link-container">
                    <a className="overlay-formlink" href={link}>{link}</a>
                </div>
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
            </div>
            <div className="overlay-button-spacer">
                    <FormButton
                        buttontext="Lähetä"
                        onClick={async () => {
                            if ((Object.entries(currentErrorState).length === 0) === false) {
                                return;
                            }
                            await handleEditForm(currentFormState); //Returns success:, can be used for validation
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

export default FormView;