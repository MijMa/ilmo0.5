import 'src/styles/smallUI/formbutton.css'
import requirediconURL from "assets/images/requiredicon.png"

interface buttonproptypes {
    onClick: React.MouseEventHandler<HTMLButtonElement>,
}

const AddRequiredButton: React.FC<buttonproptypes> = ({...props}) => {

    return (
        <button className="requiredbutton" role="button" onClick={props.onClick}>
            <img src={requirediconURL} className="fieldicon"></img>
        </button>
    )
};

export default AddRequiredButton;