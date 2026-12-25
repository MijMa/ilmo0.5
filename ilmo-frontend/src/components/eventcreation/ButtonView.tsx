import { handleCreateEnF } from "src/handlers/network-handlers/handleCreateEnF";
import LoadingButton from "../smallUI/LoadingButton";
import { useState } from "react";
import { Ilmoittautumislomake } from "src/types/form-types";
import { Tapahtuma } from "src/types/event-types";
import { config } from "src/envconfig";

interface ButtonViewProps {
    formCreationView: number;
    setFCView: React.Dispatch<React.SetStateAction<number>>;
    eventState: Tapahtuma;
    formState: Ilmoittautumislomake;
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
    setSubmitSuccess: React.Dispatch<React.SetStateAction<boolean>>
    setSubmitFailure: React.Dispatch<React.SetStateAction<boolean>>
    setFormLink: React.Dispatch<React.SetStateAction<string>>
}

const ButtonView: React.FC<ButtonViewProps> = ({
        formCreationView,
        setFCView,
        eventState,
        formState,
        errorState,
        setErrorState,
        setSubmitSuccess,
        setSubmitFailure,
        setFormLink
    }) => {
  
    const [loading, setLoading] = useState(false);
        //Muuttaa esillä olevaa kyselynluomisen sivua ja päivittää arvojen pysyvyyttä localstoragessa
    const handleNextView = () => {
        if (Object.entries(errorState).length === 0) {
            setFCView((prevView) => (prevView < 3 ? prevView + 1 : 1));
            localStorage.setItem("eventCreationState", JSON.stringify(eventState));
            localStorage.setItem("formCreationState", JSON.stringify(formState));
            localStorage.setItem("errorState", JSON.stringify(errorState)); //remnant, not tested, usable
        } else {return;}
    }
    const handlePreviusView = () => {
        setFCView((prevView) => (prevView < 3 ? prevView - 1 : 1));
        setErrorState([]); //Clear errorstate on return to avoid navigation lock
    }
    const handleReturn = () => {
        setFCView(1);
    }

    const handleSubmit = async () => {
        //Localdev has no backend: skip creation, go to the result page with the mock signup page link
        if (config.VITE_ENVIRONMENT === "localdev") {
            setFormLink(config.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/01");
            setSubmitSuccess(true);
            setTimeout(() => setSubmitSuccess(false), 2510);
            localStorage.clear();
            setFCView(3);
            return;
        }
        setLoading(true);
        const requestresultCreation = await handleCreateEnF(eventState, formState);
        setLoading(false);
        if (requestresultCreation.success) {
            setFormLink(config.VITE_FRONTEND_PATH_EVENT_SIGNUP + "/" + requestresultCreation.data?.forms[0].id);
            setSubmitSuccess(true);
            setTimeout(() => setSubmitSuccess(false), 2510);
            localStorage.clear();
            setFCView((prevView) => (prevView < 3 ? prevView + 1 : 1));
        } else {
            setSubmitFailure(true);
            setTimeout(() => setSubmitFailure(false), 2510);
        }
    }

    switch (formCreationView) {
        case 1:
            return (
                <div className="form-button-container">
                    <button className="form-button form-button-green" onClick={handleNextView}>
                        Seuraava →
                    </button>
                </div>
            );
        case 2:
            return (
                <div className="form-button-container">
                    <button className="form-button form-button-green" onClick={handlePreviusView}>
                    Edellinen ←
                    </button>
                    <div className="form-button-separator"></div>                  
                    <LoadingButton
                        buttontext="Luo tapahtuma ✨"
                        className="form-button form-button-green"
                        onClick={handleSubmit}
                        loading={loading}
                    />
                </div>
            );
        case 3:
            return (
                <div className="form-button-container">
                    <div className="form-button-separator"></div>
                    <div className="form-button-separator"></div>
                    <button className="form-button form-button-green" onClick={handleReturn}>
                        Palaa alkuun
                    </button>
                </div>
            );
        default:
            return null;
        }
}

export default ButtonView;