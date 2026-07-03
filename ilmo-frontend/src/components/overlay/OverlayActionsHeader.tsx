import editnappikuva from "assets/images/edit.png";
import closenappikuva from "assets/images/closebutton.png"
import copylinkiconURL from "assets/images/Copy-link-icon-small.svg";
import newtabiconURL from "assets/images/NewTabIconVector.svg";
import exelIconURL from "assets/images/Microsoft_Office_Excel_(2019–2025).svg";
import deleteIconURL from "assets/images/deleteicon.svg";

import "src/styles/overlay/overlay_eventview.css"
import FormButton from "../smallUI/FormButton";
import { ConfirmationPopup } from "../smallUI/ConfirmationPopup";
import { useState } from "react";

type OverlayActionsType = {
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    editToggle: boolean;
    handleEditClick: () => void;
    handleDeleteFunc?: (() => Promise<object>) | (() => Promise<void>) | void;
    link?: string;
    noButtons?: boolean;
}

const OverlayActionsHeader: React.FC<OverlayActionsType> = ({
    setOverlay,
    editToggle,
    handleEditClick,
    handleDeleteFunc,
    link,
    noButtons
}) => {

    const [popupVisible, setPopupVisible] = useState(false);
    
    return (
        <div className="overlay-actionsheader-container">
            <ConfirmationPopup
                popupText="Haluatko todella poistaa osallistujan tapahtumasta?"
                isVisible={popupVisible}
                setPopupVisible={setPopupVisible}
                hasButtons={true}
                yesOnclick={async () => {
                    handleDeleteFunc && (await handleDeleteFunc());
                    setOverlay(false);
                }}
            />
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
            {!noButtons && <div className="overlay-actionsbar-container">
                <FormButton
                    className="paddedbutton form-button-grey"
                    onClick={async () => {
                        if (link) {
                            await navigator.clipboard.writeText(link);
                        }
                    }}
                >
                    <img src={copylinkiconURL} className="buttonicon-overlay"></img>
                    <p className="nappi-ikonicredit">Icon credit: Rikas Dzihab & Muhamad Chabib Alwi @ Vecteezy.com</p>
                </FormButton>
                <FormButton
                    className="paddedbutton form-button-grey"
                    onClick={() => window.open(link, "_blank")}
                >
                    <img src={newtabiconURL} className="buttonicon-overlay"></img>
                </FormButton>
                <FormButton
                    className="paddedbutton form-button-grey"
                    onClick={() => console.log("Implement open in exel")}
                >
                    <img src={exelIconURL} className="buttonicon-overlay"></img>
                </FormButton>
                <FormButton
                    className={"paddedbutton form-button-red" + (!editToggle ? " button-disabled" : "")}
                    onClick={() => setPopupVisible(true)}
                    disabled={!editToggle} //Opposite of 'are we able to edit right now?'
                >
                    <img src={deleteIconURL} className="buttonicon-overlay"></img>
                </FormButton>

            </div>}
        </div>
    )
}

export { OverlayActionsHeader };