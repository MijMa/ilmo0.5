
import { osallistuja } from "src/types/participant-types";

type HandleChangeParticipant = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    state: osallistuja,
    setState: React.Dispatch<React.SetStateAction<osallistuja>>,
    statePath: string,
    index?: string, //For radio buttons
) => void;


// Muuttaa Participant staten arvoja sen mukaan mitä osallistujaa tarkastellaan (key)
const handleChangeParticipant: HandleChangeParticipant = (
    e,
    state,
    setState,
    statePath,
    index,
) => {
    const { value } = e.currentTarget; //name === order kun ollaan fields -rakenteissa

    const tempstate = window.structuredClone(state);
    let clone = tempstate as Record<string, any>;
    const keys = statePath.split(".").concat("value");
    if (index) keys.push(index); //Index (of a radio button input) is added when needed

    for (let i = 1; i < (keys.length -1); i++) {
        clone = clone[keys[i]];
    }

    clone[keys[keys.length - 1]] = [value];

    setState(tempstate);
}

export { handleChangeParticipant };