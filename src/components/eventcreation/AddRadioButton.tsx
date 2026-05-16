import { ilmoittautumislomake } from "src/types/form-types";

interface addfieldsprops {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    order: number;
}

//Addfields function for adding individual radio buttons to radio group
const addRadioButton = ({state, setState, order} :addfieldsprops) => {
    const tempstate = window.structuredClone(state);
    if (Array.isArray(tempstate.fields[order].label)) {
        tempstate.fields[order].label.push("");
    }

    setState(tempstate);
}

export default addRadioButton