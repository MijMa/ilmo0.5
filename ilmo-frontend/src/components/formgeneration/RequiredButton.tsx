import { handleChangeRequired } from "src/handlers/formHandlers/handleChangeRequired"
import AddRequiredButton from "./AddRequiredButton"
import RemoveRequiredButton from "./removeRequiredButton"
import { ilmoittautumislomake } from "src/types/form-types"

interface RequiredButtonProps {
    statePath: string,
    listObj: ilmoittautumislomake["fields"][0],
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    disableinputs?: boolean;
}

const RequiredButton: React.FC<RequiredButtonProps> = ({statePath, listObj, state, setState, disableinputs}) => {

    return(
        <>
            {listObj.validators.includes("required") ?
                <>*<RemoveRequiredButton
                    onClick={() => {
                        if (!disableinputs) handleChangeRequired(statePath, listObj.order, state, setState)}}
                /></>
                :
                <>&nbsp;&nbsp;<AddRequiredButton
                    onClick={() => {
                        if (!disableinputs) handleChangeRequired(statePath, listObj.order, state, setState)}}
                /></>
            }
        </>
    )
};

export { RequiredButton };