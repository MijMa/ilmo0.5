import minusIcon from "assets/images/minus.png";
import 'src/styles/smallUI/formbutton.css'
import { ilmoittautumislomake } from "src/types/form-types";
import { handleRemoveFieldFromState } from "src/handlers/formHandlers/handleremoveSubfieldFromState";

interface buttonproptypes {
    className?: string; //For radio removal buttons
    subField?: boolean;
    state: ilmoittautumislomake;
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
    statePath: string;
}

const RemoveFieldButton: React.FC<buttonproptypes> = ({className, state, setState, statePath}) => {

    return(
        <button
            className={className ? "fieldbutton" + " " + className : "fieldbutton"}
            role="button"
            onClick={() => handleRemoveFieldFromState(state, setState, statePath)}
            >
            <img src={minusIcon} className="fieldicon"></img>
        </button>
    )
}

export default RemoveFieldButton;