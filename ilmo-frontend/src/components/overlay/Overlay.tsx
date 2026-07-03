import "src/styles/overlay/overlay.css";
import { useEffect, useRef, useState } from "react";
import tabiconevent_inactive from "assets/images/origTabiconE.svg";
import tabiconevent_active from "assets/images/tabiconevent.svg";
import tabiconform_inactive from "assets/images/origTabiconF.svg";
import tabiconform_active from "assets/images/tabiconform.svg";
import tabiconparticipant_inactive from "assets/images/origTabiconP.svg"
import tabiconparticipant_active from "assets/images/tabiconparticipant.svg"
import FormView from "./FormView.tsx";
import EventView from "./EventView.tsx";
import { ilmoittautumislomake } from "src/types/form-types.ts";
import { tapahtuma } from "src/types/event-types.ts";
import ParticipantView from "./ParticipantView.tsx";
import { osallistuja } from "src/types/participant-types.ts";

interface eventoverlayprops {
    overlayvisible: boolean;
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    currentEventState: tapahtuma;
    setCurrentEventState: React.Dispatch<React.SetStateAction<tapahtuma>>;
    currentFormState: ilmoittautumislomake;
    setCurrentFormState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
    currentParticipantState: osallistuja[];
    setCurrentParticipantState: React.Dispatch<React.SetStateAction<osallistuja[]>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
    onUpdate: () => Promise<void>;
}

const Overlay: React.FC<eventoverlayprops> = ({
    overlayvisible,
    setOverlay,
    currentEventState,
    setCurrentEventState,
    currentFormState,
    setCurrentFormState,
    currentParticipantState,
    setCurrentParticipantState,
    currentErrorState,
    setCurrentErrorState,
    onUpdate,
}) => {
    
    const mainOverlayRef = useRef<HTMLDivElement | null>(null);
    const [activeTab, setActiveTab] = useState<number>(1);
    const handleEventTabClick = (e :React.MouseEvent<HTMLButtonElement>) => {
        switch (e.currentTarget.id) {
            case "eventtab":
                setActiveTab(1);
                return;
            case "formtab":
                setActiveTab(2);
                return;
            case "participanttab":
                setActiveTab(3);
                return;
            default:
                return;
        }
    }

    const renderOverlayView = (activeTab: number) => {
        switch(activeTab) {
            case 1:
                return <EventView
                        currentEventState={currentEventState}
                        setCurrentEventState={setCurrentEventState}
                        currentErrorState={currentErrorState}
                        setCurrentErrorState={setCurrentErrorState}
                        setOverlay={setOverlay}
                        onUpdate={onUpdate}
                    />
            case 2:
                return <FormView
                        currentFormState={currentFormState}
                        setCurrentFormState={setCurrentFormState}
                        currentErrorState={currentErrorState}
                        setCurrentErrorState={setCurrentErrorState}
                        setOverlay={setOverlay}
                        onUpdate={onUpdate}
                    />
            case 3:
                return <ParticipantView
                        currentFormState={currentFormState}
                        currentParticipantState={currentParticipantState}
                        setCurrentParticipantState={setCurrentParticipantState}
                        currentErrorState={currentErrorState}
                        setCurrentErrorState={setCurrentErrorState}
                        setOverlay={setOverlay}
                        onUpdate={onUpdate}
                    />
        }
    }

    //Start the overlay 1/10 below the screen top bar + current scroll
    const pxToVh = window.innerHeight * 0.10;
    useEffect(() => {
        mainOverlayRef.current ? mainOverlayRef.current.style.top = `${window.scrollY + pxToVh}px` : null;
    }, []);

    return (
        overlayvisible &&
        <>
            <div className="event-overlay-background" onClick={() => setOverlay(!overlayvisible)}/>
            <div ref={mainOverlayRef} className="event-overlay-container-outer">
                <div className="event-overlay-container-middle">
                    <div className="tabs-container">
                        <button 
                            id="eventtab" 
                            className="tab-button" 
                            onClick={handleEventTabClick} 
                        >
                            <div className="tab-button-text">
                                Tapahtuma
                            </div>
                            <img 
                                src={activeTab === 1 ? tabiconevent_active : tabiconevent_inactive}
                                className="tab-button-image">
                            </img>
                        </button>
                        <button 
                            id="formtab" 
                            className="tab-button" 
                            onClick={handleEventTabClick} 
                        >
                            <div className="tab-button-text">
                                Lomake
                            </div>
                            <img 
                                src={activeTab === 2 ? tabiconform_active : tabiconform_inactive}
                                className="tab-button-image">
                            </img>
                        </button>
                        <button 
                            id="participanttab" 
                            className="tab-button" 
                            onClick={handleEventTabClick} 
                        >
                            <div className="tab-button-text">
                                Osallistujat
                            </div>
                            <img 
                                src={activeTab === 3 ? tabiconparticipant_active : tabiconparticipant_inactive}
                                className="tab-button-image">
                            </img>
                        </button>
                    </div>
                    {renderOverlayView(activeTab)}
                </div>
            </div>
        </>
    )
}

export default Overlay;