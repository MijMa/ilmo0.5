import plusIconURL from "assets/images/plus.png";
import 'src/styles/components/smallUI/formbutton.css'
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";

interface buttonproptypes {
    onClick: React.MouseEventHandler<HTMLButtonElement>,
}

const AddFieldButton: React.FC<buttonproptypes> = ({...props}) => {

    const subfieldToggleEnabled = useToggleAddSubfieldsStore(state => state.enabled);
        
    return(
        <button
            className={subfieldToggleEnabled ?
                "addfield-button glow"
                : "addfield-button"
            }
            role="button"
            onClick={props.onClick}
        >
            <img src={plusIconURL} className="fieldicon"></img>
        </button>
    )
}

export default AddFieldButton;