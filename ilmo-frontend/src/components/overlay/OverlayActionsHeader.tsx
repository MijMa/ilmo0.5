import editnappikuva from "assets/images/edit.png";
import closenappikuva from "assets/images/closebutton.png"
import copylinkiconURL from "assets/images/Copy-link-icon-small.svg";
import newtabiconURL from "assets/images/NewTabIconVector.svg";
import exelIconURL from "assets/images/Microsoft_Office_Excel_(2019–2025).svg";
import deleteIconURL from "assets/images/deleteicon.svg";

import "src/styles/components/overlay/overlay_eventview.css"
import FormButton from "../smallUI/FormButton";
import { ConfirmationPopup } from "../smallUI/ConfirmationPopup";
import { useState } from "react";
import { Osallistuja } from "src/types/participant-types";
import { Ilmoittautumislomake } from "src/types/form-types";
import { openParticipantsInExel } from "src/utils/cleanup/openParticipantsInExel";

type OverlayActionsType = {
    closeOverlay: () => void;
    editToggle: boolean;
    handleEditClick: () => void;
    handleDeleteFunc?: () => Promise<unknown>; //Delete button is only shown when this is given
    link?: string;
    noButtons?: boolean;
    form?: Ilmoittautumislomake; //Used for the excel column headers
    participants?: Osallistuja[] | null;
    eventName?: string; //Used for the excel file name
}

const OverlayActionsHeader: React.FC<OverlayActionsType> = ({
    closeOverlay,
    editToggle,
    handleEditClick,
    handleDeleteFunc,
    link,
    noButtons,
    participants,
    form,
    eventName,
}) => {

    const [popupVisible, setPopupVisible] = useState(false);
    
    return (
        <div className="overlay-actionsheader-container">
            {handleDeleteFunc && <ConfirmationPopup
                popupText="Haluatko todella poistaa tapahtuman?"
                isVisible={popupVisible}
                setPopupVisible={setPopupVisible}
                hasButtons={true}
                yesOnclick={async () => {
                    await handleDeleteFunc();
                }}
            />}
            <div className="overlay-header-div">
                <div className="editnappi-container">
                    <p className="nappi-ikonicredit">icon credit: Phoenix Group @flaticon.com</p>
                    <button 
                        className={editToggle ? "editnappi editnappi-toggled" : "editnappi"}
                        aria-label="Kytke lomakearvojen muokkaaminen päälle/pois"
                        title="Kytke lomakearvojen muokkaaminen päälle/pois"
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
                    <button
                        className="close-button"
                        aria-label="Sulje ikkuna"
                        title="Sulje ikkuna"
                        role="button"
                        onClick={() => closeOverlay()}>
                        <img src={closenappikuva} className="buttonicon-overlay"></img>
                    </button>
                </div>
            </div>
            {!noButtons && <div className="overlay-actionsbar-container">
                <FormButton
                    className="paddedbutton form-button-grey"
                    ariaLabel="Kopioi linkki leikepöydälle"
                    title="Kopioi linkki leikepöydälle"
                    onClick={async () => {
                        if (link) {
                            await navigator.clipboard.writeText(link);
                        }
                    }}
                >
                    <img src={copylinkiconURL} className="buttonicon-overlay"></img>
                    <p className="nappi-ikonicredit">Icon credit: Rikas Dzihab & Muhamad Chabib Alwi @ Vecteezy.com</p>
                </FormButton>
                <a 
                    href={link}
                    onClickCapture={(e) => {
                        e.preventDefault(); //makes the thing not do thing but browser show link
                    }}
                >
                    <FormButton
                        className="paddedbutton form-button-grey"
                        ariaLabel="Avaa ilmoittautumislomake uuteen välilehteen"
                        title="Avaa ilmoittautumislomake uuteen välilehteen"
                        onClick={() => window.open(link, "_blank")}
                    >
                        <img src={newtabiconURL} className="buttonicon-overlay"></img>
                    </FormButton>
                </a>
                <FormButton
                    className="paddedbutton form-button-grey"
                    ariaLabel="Avaa exelissä"
                    title="Avaa exelissä"
                    onClick={() => (participants && form && eventName) && 
                        openParticipantsInExel(participants, form, eventName)
                    }
                >
                    <img src={exelIconURL} className="buttonicon-overlay"></img>
                </FormButton>
                {handleDeleteFunc && <FormButton
                    className={"paddedbutton form-button-red" + (!editToggle ? " button-disabled" : "")}
                    ariaLabel="Poista tapahtuma lomakkeineen"
                    title="Poista tapahtuma lomakkeineen"
                    onClick={() => setPopupVisible(true)}
                    disabled={!editToggle} //Opposite of 'are we able to edit right now?'
                >
                    <img src={deleteIconURL} className="buttonicon-overlay"></img>
                </FormButton>}

            </div>}
        </div>
    )
}

export { OverlayActionsHeader };