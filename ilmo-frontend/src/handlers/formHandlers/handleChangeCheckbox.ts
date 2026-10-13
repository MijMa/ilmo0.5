import { Osallistuja } from "src/types/participant-types";


type HandleChangeCheckboxProps = (
    e: React.ChangeEvent<HTMLInputElement>,
    state: Osallistuja,
    setState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    statePath: string,
) => void;


export const handleChangeCheckbox: HandleChangeCheckboxProps = (e, state, setState, statePath) => {
    const { checked }: {name: string, checked: boolean} = e.currentTarget;

    const keys = statePath.split(".").concat("value");
    const tempState = window.structuredClone(state);
    let obj = tempState as any; //object key typing circumvent

    for (let i = 1; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
    }
    obj[String(keys[keys.length - 1])] = e.target.checked;

    obj[keys[keys.length - 1]] = checked ? "true" : "false";
    setState(tempState);
};
