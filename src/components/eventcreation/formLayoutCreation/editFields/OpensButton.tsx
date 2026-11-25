import OpensButtonActiveURI from "assets/images/opensIcon_active.svg"
import OpensButtonInactiveURI from "assets/images/opensIcon_inactive.svg"
import { handleChangeState } from "src/handlers/formHandlers/handleChangeState";
import { Ilmoittautumislomake } from "src/types/form-types";

interface OpensButtonProps {
    opensVal: boolean,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    path: string,
    disableInputs: boolean | undefined,
}

const OpensButton: React.FC<OpensButtonProps> = ({opensVal, setState, path, disableInputs}) => {

    return(
        <button
            className={"labelbutton form-button-brighthover"}
            role="button"
            onClick={() => {handleChangeState(path, !opensVal, setState)}}
            disabled={disableInputs}
        >
            <img className="fieldicon" src={opensVal ? OpensButtonActiveURI : OpensButtonInactiveURI}/>
        </button>
    )
};

export { OpensButton };