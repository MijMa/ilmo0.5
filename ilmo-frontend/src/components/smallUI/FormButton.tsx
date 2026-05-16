import { MouseEventHandler } from "react";
import 'src/styles/smallUI/formbutton.css'

interface buttonprops {
    buttontext: string,
    className: string,
    onClick?: MouseEventHandler<HTMLButtonElement> | undefined,
    type?: "submit",
}

// Button with a visual downwards shift after click
 //Pseudo element of the div handles the visual shift
const FormButton: React.FC<buttonprops> = ({type = undefined, onClick, ...props}) => {
    return(
        <button type={type} onClick={onClick} className={"clear-button" + " " + props.className}>
            {props.buttontext}
        </button>
    )
}

export default FormButton;