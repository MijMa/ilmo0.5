import minusIcon from "assets/images/minus.png";
import 'src/styles/components/smallUI/formbutton.css'
import { Ilmoittautumislomake } from "src/types/form-types";
import { handleRemoveFieldFromState } from "src/handlers/formHandlers/handleremoveFieldFromState";

interface buttonproptypes {
    className?: string; //For radio removal buttons
    subField?: boolean;
    state: Ilmoittautumislomake;
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>;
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