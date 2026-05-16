import { handleChangeRequired } from "src/handlers/formHandlers/handleChangeRequired"
import AddRequiredButton from "./AddRequiredButton"
import RemoveRequiredButton from "./removeRequiredButton"
import { ilmoittautumislomake } from "src/types/form-types"
import { validatorMap } from "src/tests&data/validation/validatorMap"

interface RequiredButtonProps {
    statePath: string,
    listObj: Omit<ilmoittautumislomake["fields"][0], "subFields"> & Partial<Pick<ilmoittautumislomake["fields"][0], "subFields">>,
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    validator?: string | undefined;
    disableinputs?: boolean;
}

//Currently only accepts 1 validator, same for handler
const RequiredButton: React.FC<RequiredButtonProps> = ({
    statePath,
    listObj,
    state,
    setState,
    validator = "required", //default if none given
    disableinputs
}) => {

    const validators: string[] = Object.keys(validatorMap);

    return(
        <>
            {validators.some((v) => listObj.validators.includes(v)) ?
                <>*<RemoveRequiredButton
                    onClick={() => {
                        if (!disableinputs) handleChangeRequired(statePath, state, setState, validator)}}
                /></>
                :
                <>&nbsp;&nbsp;<AddRequiredButton
                    onClick={() => {
                        if (!disableinputs) handleChangeRequired(statePath, state, setState, validator)}}
                /></>
            }
        </>
    )
};

export { RequiredButton };