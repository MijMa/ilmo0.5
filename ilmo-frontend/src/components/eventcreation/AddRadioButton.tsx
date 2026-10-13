import { Ilmoittautumislomake } from "src/types/form-types";

interface addfieldsprops {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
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