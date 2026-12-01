import { Ilmoittautumislomake } from "src/types/form-types";

interface addfieldsprops {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    order: number;
}

//Addfields function for adding individual radio buttons to radio group by adding labels
const addRadioButton = ({state, setState, order} :addfieldsprops) => {
    setState(prev => {
        const labels = prev.fields[order].label;
        if (!Array.isArray(labels)) {
            return prev;
        }

        return {
            ...prev,
            fields: prev.fields.map((field, index) =>
                index === order
                    ? { ...field, label: [...labels, ""] }
                    : field
            ),
        };
    })
}

export default addRadioButton