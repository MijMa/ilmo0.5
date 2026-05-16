import { validatorMap } from "src/tests&data/validation/validatorMap";
import { ilmoittautumislomake } from "src/types/form-types";

export const handleChangeRequired = (
    statePath: string,
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    validator: string
): void => {

    const tempstate = window.structuredClone(state);

    let validatorTarget = tempstate as Record<string, any>;
    const keys = statePath.split(".");
    const validators: string[] = Object.keys(validatorMap);

    for (let i = 1; i < (keys.length); i++) {
        validatorTarget = validatorTarget[keys[i]];
    }
        
    if (validators.some((v) => validatorTarget.validators.includes(v))) {
        //here we cannot write 'validatorTarget =' since it counts as reassignment
            //and breaks the object reference
        validatorTarget.validators = validatorTarget.validators.filter((v2: string) => v2 !== validator); //Throw out given validator
    } else {
        validatorTarget.validators = [...validatorTarget.validators, validator];
    }

    setState(tempstate);
    return;
}