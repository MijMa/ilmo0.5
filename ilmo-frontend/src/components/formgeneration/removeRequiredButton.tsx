import 'src/styles/smallUI/formbutton.css'
import redrequirediconURL from "assets/images/redrequiredicon.png"

interface buttonproptypes {
    onClick: React.MouseEventHandler<HTMLButtonElement>,
}

const RemoveRequiredButton: React.FC<buttonproptypes> = ({...props}) => {

    return (
        <button className="requiredbutton" role="button" onClick={props.onClick}>
            <img src={redrequirediconURL} className="fieldicon"></img>
        </button>
    )
};

export default RemoveRequiredButton;