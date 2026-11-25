import { handleChangeRequired } from "src/handlers/formHandlers/handleChangeRequired"
import AddRequiredButton from "./AddRequiredButton"
import RemoveRequiredButton from "./removeRequiredButton"
import { Ilmoittautumislomake } from "src/types/form-types"
import { inputValidators } from "src/tests&data/validation/inputValidators"

interface RequiredButtonProps {
    statePath: string,
    listObj: | Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    validator?: string | undefined;
    disableinputs?: boolean | undefined;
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

    const validators: string[] = Object.keys(inputValidators);

    return(
        <>
            {validators.some((v) => listObj.validators.includes(v)) ?
                <>*<RemoveRequiredButton
                    onClick={() => {
                        if (!disableinputs) handleChangeRequired(statePath, state, setState, validator)}}
                    disableinputs={disableinputs}
                /></>
                :
                <>&nbsp;&nbsp;<AddRequiredButton
                    onClick={() => {
                        if (!disableinputs) handleChangeRequired(statePath, state, setState, validator)}}
                    disableinputs={disableinputs}
                /></>
            }
        </>
    )
};

export { RequiredButton };