import 'src/styles/components/smallUI/formbutton.css'
import requirediconURL from "assets/images/requiredicon.png"

interface buttonproptypes {
    onClick: React.MouseEventHandler<HTMLButtonElement>,
    disableinputs: boolean | undefined,
}

const AddRequiredButton: React.FC<buttonproptypes> = ({...props}) => {

    return (
        <button className="labelbutton" role="button" onClick={props.onClick} disabled={props.disableinputs}>
            <img src={requirediconURL} className="fieldicon"></img>
        </button>
    )
};

export default AddRequiredButton;