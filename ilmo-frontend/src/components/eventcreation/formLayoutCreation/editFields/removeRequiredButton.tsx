import 'src/styles/components/smallUI/formbutton.css'
import redrequirediconURL from "assets/images/redrequiredicon.png"

interface buttonproptypes {
    onClick: React.MouseEventHandler<HTMLButtonElement>,
    disableinputs: boolean | undefined,
}

const RemoveRequiredButton: React.FC<buttonproptypes> = ({...props}) => {

    return (
        <button className="labelbutton" role="button" onClick={props.onClick} disabled={props.disableinputs}>
            <img src={redrequirediconURL} className="fieldicon"></img>
        </button>
    )
};

export default RemoveRequiredButton;