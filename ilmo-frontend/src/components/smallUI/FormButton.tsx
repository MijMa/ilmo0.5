import { MouseEventHandler, ReactNode } from "react";
import 'src/styles/components/smallUI/formbutton.css'

interface buttonprops {
    className?: string,
    title?: string,
    size?: "default" | "small" | "big" | "stretch",
    ariaLabel?: string,
    buttontext?: string,
    onClick?: MouseEventHandler<HTMLButtonElement> | undefined,
    children?: ReactNode,
    type?: "submit",
    disabled?: boolean,
}

// Button with a visual downwards shift after click
 //Pseudo element of the div handles the visual shift
const FormButton: React.FC<buttonprops> = ({type = undefined, onClick, disabled, ...props}) => {
    
    const sizeSelection = props.size && "form-button-size-" + props.size; 

    const classes = " " + [
        props.className ? props.className : "form-button form-button-green",
        props.size ? sizeSelection : "form-button-size-default",
        (disabled === true) && "form-button-disabled"
    ].filter(Boolean).join(" ");

    return(
        <button
            type={type}
            role="button"
            title={props.title}
            aria-label={props.ariaLabel}
            onClick={(e) => {
                e.stopPropagation();
                disabled ? undefined : (onClick && onClick(e))
            }}
            onPointerDown={(e) => {
                e.stopPropagation()
            }}
            className={"clear-button" + " " + classes}
        >
            {props.children}
            {props.buttontext}
        </button>
    )
}

export default FormButton;