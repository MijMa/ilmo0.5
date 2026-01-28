import { handleChangeEvent } from "src/handlers/formHandlers/1handleChangeEvent";
import "src/styles/smallUI/forminput.css"
import { tapahtuma } from "src/types/event-types";
import { useState } from "react";
import z from "zod";
import { formValidate } from "src/tests&data/validation/validators";


interface textareaproptypes {
    label: string,
    name: string,
    className: string,
    labelClassName?: string,
    value: string,
    setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
    validator?: string,
    disabled?: boolean;
};

const FormTextarea: React.FC<textareaproptypes> = ({
    label,
    name,
    className,
    labelClassName,
    value,
    setState,
    errorState,
    setErrorState,
    validator,
    disabled,
}) => {
    const [error, setError] = useState<string | undefined>();
    return(
        <div className="event-input-container">
            <label className={labelClassName ? labelClassName : "form-label"}>{label}</label>
            <textarea 
                name={name}
                className={className}
                value={value}
                onChange={(e) => {
                    handleChangeEvent( e, setState ),
                    validator && formValidate(e.target.value, [validator], name, setErrorState)
                }}
                onBlur={(e) => validator && formValidate(e.target.value, [validator], name, setErrorState)}
                rows={3}
                cols={50}
                disabled={disabled}
            />
            {(Object.keys(errorState).includes(name)) && <div className='validation-error'>{errorState[name]}</div>}
        </div>
    );
}

export default FormTextarea;