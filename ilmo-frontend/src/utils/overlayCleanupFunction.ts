import { Tapahtuma } from "src/types/event-types";
import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";


type OverlayCleanupFunctionType = (props: {
    overlayVisible: boolean;
    setClickedEvents: React.Dispatch<React.SetStateAction<Tapahtuma[]>>;
    currentEventState: Tapahtuma;
    currentFormState: Ilmoittautumislomake;
    currentParticipantState: Osallistuja[];
}) => void;

//save the clickedevent state into clickedevents[], 
// used when overlay is closed via X button or background press
export const overlayCleanupFunction: OverlayCleanupFunctionType = (props) => {
    props.setClickedEvents((prevEvents) => {
        return prevEvents.map((event) => { //go trough the clickedevents list
            if (event.id === props.currentEventState.id) { //and add currentstates to existing object
                return {
                    ...props.currentEventState,
                    forms: [{
                        ...props.currentFormState,
                        participants: props.currentParticipantState
                    }]
                }
            }
            return event
        })
    });
}