import "src/styles/smallUI/admininput.css"
import { handleChangeEvent } from "src/handlers/formHandlers/1handleChangeEvent"
import { tapahtuma } from "src/types/event-types";
import { formValidate } from "src/tests&data/validation/validators";

interface inputproptypes {
    name: string,
    label: string,
    type?: string,
    className: string,
    labelClassName?: string,
    value: string | number,
    setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    validator?: string,
    disabled?: boolean,
};

//FormInput Eventin luontia ja tarkastelua varten, ks initialEventState
//Käytetään eventview ja EventCreationFields, siksi handleri on kovakoodattu
const FormInput: React.FC<inputproptypes> = ({
    label,
    name,
    type,
    className,
    labelClassName,
    value,
    setState,
    errorState,
    setErrorState,
    validator,
    disabled,
}) => {
    
    return(
        <div className="event-input-container">
            <label className={labelClassName ? labelClassName : "form-label"}>{label}</label>
            <input
                name={name}
                type={type}
                className={className}
                value={value}
                onChange={(e) => {
                    handleChangeEvent( e, setState ),
                    validator && formValidate(e.target.value, [validator], name, setErrorState)
                }}
                onBlur={(e) => validator && formValidate(e.target.value, [validator], name, setErrorState)}
                disabled={disabled}
            />
            {(Object.keys(errorState).includes(name)) && <div className='validation-error'>{errorState[name]}</div>}
        </div>
    );
}

export default FormInput;