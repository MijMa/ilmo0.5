import { ilmoittautumislomake } from "src/types/form-types";

export const handleChangeRequired = (statePath: string, order: number, state: ilmoittautumislomake, setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>): void => {
    const tempstate = window.structuredClone(state);

    let validatorTarget = tempstate as Record<string, any>;
    const keys = statePath.split(".");

    for (let i = 1; i < (keys.length); i++) {
        validatorTarget = validatorTarget[keys[i]];
    }
        
    if (validatorTarget.validators.includes("required")) {
        //here we cannot write 'validatorTarget =' since it counts as reassignment
            //and breaks the object reference
        validatorTarget.validators = validatorTarget.validators.filter((v: string) => v !== "required"); //Throw out 'required'
    } else {
        validatorTarget.validators = [...validatorTarget.validators, "required"];
    }

    setState(tempstate);
    return;
}