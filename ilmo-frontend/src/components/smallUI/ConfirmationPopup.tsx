import FormButton from "./FormButton";
import { useEffect, useRef } from "react";

import closenappikuvaURI from "assets/images/closebutton.png"
import "src/styles/components/smallUI/confirmationpopup.css"


type ConfirmationPopupTypes = {
    popupText: string;
    //The responsibility of evaluating popup visibility is on the parent
    isVisible: boolean;
    setPopupVisible?: React.Dispatch<React.SetStateAction<any>>;
    hasButtons?: boolean;
    yesOnclick?: () => {} | void;
}

const ConfirmationPopup: React.FC<ConfirmationPopupTypes> = ({
    popupText,
    isVisible,
    setPopupVisible,
    hasButtons,
    yesOnclick
}) => {
    if (!isVisible) return null; //Checks whether or not to render the popup, passed from prop

    const popupRef = useRef<HTMLDivElement | null>(null);
    const pxToVh = window.innerHeight * 0.20;
    useEffect(() => {
        popupRef.current ? popupRef.current.style.top = `${window.scrollY + pxToVh}px` : null;
    }, []);
    
    return (
        <div>
            <div className="popup-background" onClick={(prev) => {
                    setPopupVisible && setPopupVisible(!prev)
                }}>
            </div>
            <div ref={popupRef} className="popup-overlay-main">
                <div className="popup-closebutton-container">
                    <p className="nappi-ikonicredit">icon credit: xnimrodx @flaticon.com</p>
                    <button className="close-button" role="button" onClick={() => {
                            setPopupVisible && setPopupVisible(undefined)
                        }}>
                        <img src={closenappikuvaURI} className="buttonicon-overlay"></img>
                    </button>
                </div>

                <div className="popup-text-container">
                    {popupText}
                </div>
                <div className="popup-buttons-container">
                    { hasButtons &&
                    <>
                        <FormButton 
                            className="form-button form-button-red"
                            buttontext="Kyllä"
                            onClick={() => {
                                setPopupVisible && setPopupVisible(undefined);
                                yesOnclick && yesOnclick()
                            }}
                        >
                        </FormButton>
                        <FormButton 
                            className="form-button form-button-grey"
                            buttontext="En"
                            onClick={() => {
                                setPopupVisible && setPopupVisible(undefined)
                            }}
                        >
                        </FormButton>                    
                    </>
                    }
                </div>
            </div>
        </div>
    )
}

export { ConfirmationPopup }