import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import SignupRadio from "../smallUI/SignupRadio";
import { handleChangeCheckbox } from "src/handlers/formHandlers/handleChangeCheckbox";
import { formValidate, participantValidate } from "src/tests&data/validation/validators";

interface CreateSubfieldsParticipantProps {
    formState: ilmoittautumislomake,
    participantState: osallistuja,
    setState: React.Dispatch<React.SetStateAction<osallistuja>>,
    statePath: string,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    fieldIndex: number,
    disabled?: boolean,
    titleless?: boolean,
}

const CreateSubfieldsParticipant: React.FC<CreateSubfieldsParticipantProps> = ({
    formState,
    participantState,
    setState,
    errorState,
    setErrorState,
    statePath,
    fieldIndex,
    disabled = false,
    titleless = false,
}) => {

    if (formState.fields[fieldIndex].subFields.length > 0) {
        return formState.fields[fieldIndex].subFields.map((subfieldObj, key) => {
            const validatorBool = subfieldObj.validators.length > 0; //Prolly dont need this    
            if (
                subfieldObj.type === "input" ||
                subfieldObj.type === "email" ||
                subfieldObj.type === "name"
            ) {
                return(
                    <div className="form-input-container" key={key}>
                        <label className="form-label">{subfieldObj.value}</label>
                        <div className="createfields-container">
                            <input
                                name={key.toString()}
                                type={subfieldObj.type}
                                className={"form-input"}
                                value={participantState.answers[fieldIndex].subFields[key].value}
                                onChange={(e) => {
                                    handleChangeState(
                                        statePath + "." + key,
                                        e,
                                        setState
                                    )
                                    validatorBool && 
                                    participantValidate(
                                        e.target.value,
                                        subfieldObj.validators,
                                        statePath + "." + key,
                                        setErrorState
                                    )
                                }}

                                disabled={disabled}
                            />
                        </div>
                        {(Object.keys(errorState).includes(""+"state.answers." + key)) && 
                                <div className='validation-error'>{errorState["state.answers." + key]}</div>
                        }
                    </div>
                )
            }
            else if (subfieldObj.type === "header" && !titleless) return(
                <div className="createfields-container" key={key}>
                    <header
                        className="form-header"
                    >
                        {subfieldObj.value}
                    </header>
                </div>
            )
            else if (subfieldObj.type === "div" && !titleless) return(
                <div className="createfields-container" key={key}>
                    <div className="form-text-div">{subfieldObj.value}</div>
                </div>
            )
            else if (subfieldObj.type === "textarea") return(
                <div className="form-input-container" key={key}>
                    <label className="form-label">{subfieldObj.value}</label>
                    <div className="createfields-container">
                        <textarea 
                            name={key.toString()}
                            className={"form-textarea"}
                            value={participantState.answers[key].value}
                            onChange={(e) => 
                                handleChangeState(statePath + "." + key,
                                e, 
                                setState
                            )}
                            rows={3}
                            cols={50}
                            disabled={disabled}
                        />
                    </div>
                </div>
            )
            else if (subfieldObj.type === "checkbox") return(
                <div className="form-input-container" key={key}>
                    <div className="createfields-container">
                        <div className="checkbox-div">
                            <input
                                name={key.toString()}
                                type="checkbox"
                                className={"form-input-checkbox"}
                                value={participantState.answers[key].value} // a string value
                                checked={participantState.answers[key].value === "true"}
                                onChange={(e) => handleChangeCheckbox(e, participantState, setState, statePath)}
                                disabled={disabled}
                            />
                            <label className="checkbox-label">{subfieldObj.value}</label>
                        </div>
                    </div>
                </div>
            )
            else if (subfieldObj.type === "radio") return(
                    <div className="form-input-container" key={key}>
                        <label className="form-label">{subfieldObj.label}</label>
                        <div className="createfields-container">
                            <SignupRadio
                                order={key}
                                value={participantState.answers[subfieldObj.order].value}
                                state={participantState}
                                setState={setState}
                                statePath={statePath}
                                disabled={disabled}
                            />
                        </div>
                    </div>
            );
            return ( //Fallback
                <div key={key}>INVALID FIELD INPUT</div>
            );
        })
    };
}

export { CreateSubfieldsParticipant };