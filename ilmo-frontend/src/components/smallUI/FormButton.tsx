import { MouseEventHandler, ReactNode } from "react";
import 'src/styles/smallUI/formbutton.css'

interface buttonprops {
    buttontext?: string,
    className?: string,
    onClick?: MouseEventHandler<HTMLButtonElement> | undefined,
    children?: ReactNode,
    type?: "submit",
    disabled?: boolean,
}

// Button with a visual downwards shift after click
 //Pseudo element of the div handles the visual shift
const FormButton: React.FC<buttonprops> = ({type = undefined, onClick, disabled, ...props}) => {
    
    const classes = " " + [
        props.className ? props.className : "form-button form-button-green",
        (disabled === true) && "form-button-disabled"
    ].filter(Boolean).join(" ");

    return(
        <button
            type={type}
            onClick={(e) => {
                e.stopPropagation();
                disabled ? undefined : (onClick && onClick(e))
            }}
            onPointerDown={(e) => {
                e.stopPropagation()
            }}
            className={"clear-button" + " " + classes}
        >
            {props.buttontext}
            {props.children}
        </button>
    )
}

export default FormButton;