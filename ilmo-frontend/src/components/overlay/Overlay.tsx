import "src/styles/components/overlay/overlay.css";
import React, { useEffect, useRef, useState } from "react";
import tabiconevent_inactive from "assets/images/origTabiconE.svg";
import tabiconevent_active from "assets/images/tabiconevent.svg";
import tabiconform_inactive from "assets/images/origTabiconF.svg";
import tabiconform_active from "assets/images/tabiconform.svg";
import tabiconparticipant_inactive from "assets/images/origTabiconP.svg"
import tabiconparticipant_active from "assets/images/tabiconparticipant.svg"
import EventView from "./EventView.tsx";
import FormView from "./FormView.tsx";
import ParticipantView from "./ParticipantView.tsx";
import { Tapahtuma } from "src/types/event-types.ts";
import { Ilmoittautumislomake } from "src/types/form-types.ts";
import { Osallistuja } from "src/types/participant-types.ts";
import { overlayCleanupFunction } from "src/utils/overlayCleanupFunction.ts";

interface eventoverlayprops {
    overlayVisible: boolean;
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    clickedEvent: string | undefined;
    clickedEvents: Tapahtuma[];
    setClickedEvents: React.Dispatch<React.SetStateAction<Tapahtuma[]>>
    onUpdate: () => Promise<void>;
}

// and add the useeffect save on close, and destruction on save
const Overlay: React.FC<eventoverlayprops> = ({
    overlayVisible,
    setOverlay,
    clickedEvent,
    clickedEvents,
    setClickedEvents,
    onUpdate, //Function to call upon successful form submit(update event data)
}) => {

    const currentEvent = clickedEvents.find(item => item.id === clickedEvent)!; //look if list has the clicked event
    if (currentEvent.forms === undefined) return; //The type allows forms? so this safeguards the rest of code
    const { forms, ...event } = currentEvent;
    const participants = currentEvent.forms[0].participants; //Illegal code with the hardcoded [0], will blow up if expanded on TODO
    
    // initialize overlay state with the data of whatever event that was clicked
    const [currentEventState, setCurrentEventState] = useState<Tapahtuma>(event);
	const [currentFormState, setCurrentFormState] = useState<Ilmoittautumislomake>(forms[0]); //illegal hardcoded [0] but whatever
	const [currentParticipantState, setCurrentParticipantState] = useState<Osallistuja[]>(participants!);
    const [currentErrorState, setCurrentErrorState] = useState<Record<string, any>>([]);
    const [activeTab, setActiveTab] = useState<number>(1);

    const mainOverlayRef = useRef<HTMLDivElement | null>(null);
    //Start the overlay 1/10 below the screen top bar + current scroll
    const pxToVh = window.innerHeight * 0.10;
    useEffect(() => {
        mainOverlayRef.current ? mainOverlayRef.current.style.top = `${window.scrollY + pxToVh}px` : null;
    }, []);

    //save the possibly currently modified clickedevent state when overlay is closed
    const closeOverlayFunction = () => {
        setOverlay(!overlayVisible);
        overlayCleanupFunction({
            overlayVisible,
            setClickedEvents,
            currentEventState,
            currentFormState,
            currentParticipantState,
        });
    }
    //Submit the event update and reset the clicked events array. Lazy solution to clicked events track
    const updateClickedEvents = () => {
        setClickedEvents((prevEvents) => {
            const submittedevent = prevEvents.find((element) => {
                element.id === currentEventState.id
            })
            if (submittedevent) {
                return [submittedevent] //have to leave the open event in the list
            } else return prevEvents;
        })
    };
    //Delete the event from clicked events[] and close overlay, used on event deletion
    const clickedEventDelete = (eventID: string) => {
        setOverlay(!overlayVisible);
        setClickedEvents(prevEvents => (
            prevEvents.filter(p => p.id !== eventID)
        ));
        onUpdate(); //Fetches new events(lists and allevents) without waiting
    };

    return (
        <>
            <div className="event-overlay-background" onClick={() => closeOverlayFunction()}/>
            <div ref={mainOverlayRef} className="event-overlay-container-outer">
                <div className="event-overlay-container-middle">
                    <div className="tabs-container">
                        <button 
                            id="eventtab" 
                            className="tab-button" 
                            onClick={() => setActiveTab(1)} 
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
                            onClick={() => setActiveTab(2)} 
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
                            onClick={() => setActiveTab(3)} 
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
                    {
                    (activeTab === 1) &&
                        <EventView
                            closeOverlay={() => closeOverlayFunction()}
                            clickedEventDelete={() => clickedEventDelete(currentEventState.id)}
                            updateClickedEvents={() => updateClickedEvents()}
                            currentEventState={currentEventState}
                            setCurrentEventState={setCurrentEventState}
                            currentFormState={currentFormState}
                            currentParticipantState={currentParticipantState}
                            currentErrorState={currentErrorState}
                            setCurrentErrorState={setCurrentErrorState}
                            currentFormID={forms[0].id} //more illegality
                            onUpdate={onUpdate}
                        />
                    } {
                    (activeTab === 2) &&
                        <FormView
                            closeOverlay={() => closeOverlayFunction()}
                            clickedEventDelete={() => clickedEventDelete(currentEventState.id)}
                            updateClickedEvents={() => updateClickedEvents()}
                            currentFormState={currentFormState}
                            setCurrentFormState={setCurrentFormState}
                            currentParticipantState={currentParticipantState}
                            currentErrorState={currentErrorState}
                            setCurrentErrorState={setCurrentErrorState}
                            onUpdate={onUpdate}
                            eventName={currentEventState.name}
                        />
                    }{
                    (activeTab === 3) &&
                        <ParticipantView
                            closeOverlay={() => closeOverlayFunction()}
                            updateClickedEvents={() => updateClickedEvents()}
                            currentFormState={currentFormState}
                            currentParticipantState={currentParticipantState}
                            setCurrentParticipantState={setCurrentParticipantState}
                            currentErrorState={currentErrorState}
                            setCurrentErrorState={setCurrentErrorState}
                            onUpdate={onUpdate}
                        />
                    }
                </div>
            </div>
        </>
    )
}

export default Overlay;