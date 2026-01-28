import minusIcon from "assets/images/minus.png";
import 'src/styles/smallUI/formbutton.css'
import { ilmoittautumislomake } from "src/types/form-types";

interface buttonproptypes {
    order: number;
    index: string;
    state: ilmoittautumislomake;
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
}

const handleRemoveFromState = ({order, index, state, setState}: buttonproptypes) => {
    const stateFields = window.structuredClone(state).fields;
    const updatedValues = [...stateFields[order].value];
    updatedValues.splice(+index, 1);
    stateFields[order] = {...stateFields[order], value: updatedValues}

    setState({ ...state, fields: stateFields });
}

const RemoveRadioOption: React.FC<buttonproptypes> = ({order, index, state, setState}) => {
    
    return(
        <button className="fieldbutton" role="button" onClick={() => handleRemoveFromState({order, index, state, setState})}>
            <img src={minusIcon} className="fieldicon"></img>
        </button>
    )
}

export default RemoveRadioOption;