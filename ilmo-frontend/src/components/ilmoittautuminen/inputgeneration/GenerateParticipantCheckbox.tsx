import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";

import { participantValidatorMap } from "src/validation/participantValidatorMap";
import { CreateSubfieldsParticipant } from "../CreateSubfieldsParticipant";
import { handleChangeCheckbox } from "src/handlers/formHandlers/handleChangeCheckbox";
import { useEffect, useState } from "react";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

import "src/styles/components/smallUI/formcheckbox.css";
import { useUnmountInput } from "src/utils/hooks/useUnmountInput";

type GenerateParticipantCheckboxProps = {
    formState: Ilmoittautumislomake,
    formFieldObj: Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    participantFieldObj: Osallistuja["answers"][0] | Osallistuja["answers"][0]["subFields"][0],
    statePath: string,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    submitAttempts: number,
    parentVal?: string | boolean | number,
    groupBoolMap?: Map<object, boolean>,
    subFieldIndex?: number,
    disabled?: boolean,
};

export const GenerateParticipantCheckbox: React.FC<GenerateParticipantCheckboxProps> = ({
    formState,
    formFieldObj,
    participantState, 
    setParticipantState,
    participantFieldObj,
    statePath,
    errorState,
    setErrorState,
    submitAttempts,
    parentVal,
    groupBoolMap,
    subFieldIndex,
    disabled,
}) => {
    
    useUnmountInput(setErrorState, statePath)
    const groupFilled = groupBoolMap?.get(formFieldObj);

    //The following error and class logic could be hidden behind a hook that provides classes
    const hasError = (Object.keys(errorState).includes(statePath));
    const [hasTyped, setHasTyped] = useState(false);
    const [hasEmptiedAfterTyping, setHasEmptied] = useState(false);

    //Logiikka: on painanut submit n errori on errorstatessa n kenttää ei ole tyhjätty errorin jälkeen
    const showErrorBorder = (submitAttempts != 0) && hasError && !hasEmptiedAfterTyping;
    const showErrorText = (submitAttempts != 0) && hasError && !hasEmptiedAfterTyping;

    useEffect(() => {
        setHasTyped(false);
        setHasEmptied(false);

        formFieldObj.validators && 
        participantValidatorMap(
            getValueByStatePath(participantState, statePath),
            formFieldObj.validators,
            statePath,
            setErrorState
        )
    }, [submitAttempts]);

    const classes = " " + [
        (showErrorBorder && hasTyped) && "error-border-yellow",
        (showErrorBorder && !hasTyped) && "error-border-red",
        (disabled === true || groupFilled) && "form-checkbox-readmode"
    ].filter(Boolean).join(" ");
    const containerClasses = ("opens" in formFieldObj && formFieldObj.opens !== undefined) 
        ? " subfield"
        : "";

    return (
        <div className={"form-input-container" + containerClasses} key={formFieldObj.order}>
            <div className="checkbox-div">
                <label className={"label-checkbox-container"}>
                    <input
                        name={formFieldObj.order.toString()}
                        type="checkbox"
                        className={"form-input-checkbox form-checkbox-white checkbox-size-big" + classes}
                        value={(subFieldIndex === undefined) ? //If undefined, assume no subfields. Better syntax blocked by tsx comp
                            participantState.answers[participantFieldObj.order].value :
                            participantState.answers[participantFieldObj.order].subFields[subFieldIndex].value
                        }
                        checked={participantState.answers[participantFieldObj.order].value === "true"}
                        onChange={(e) => { //Called natively by browser on user click which invokes: click, input, change
                            handleChangeCheckbox( //Handles change between true/false to state
                                e,
                                participantState,
                                setParticipantState,
                                statePath
                            );
                            formFieldObj.validators && 
                                participantValidatorMap(
                                    //Huom e.target.value & participantState.answers[participantFieldObj.order]
                                    JSON.stringify(e.target.checked),
                                    formFieldObj.validators,
                                    statePath,
                                    setErrorState
                                )
                            setHasTyped(true)
                            //Olettaa implisiittisesti että käyttäjä kirjoittanut ja sitten tyhjännyt koska onchangessa
                            e.target.checked === false && setHasEmptied(true)
                        }}
                        disabled={disabled || groupFilled}
                    />
                    <span className="form-label">
                        {formFieldObj.label + ((formFieldObj.validators?.length !== 0) ? "*" : "")}
                    </span>
                </label>
            </div>
            {(showErrorText) &&
                <div className='validation-error'>{errorState[statePath]}</div>
            }
            {(!!parentVal && ("subFields" in formFieldObj) && "subFields" in participantFieldObj) &&
                <CreateSubfieldsParticipant
                    formState={formState}
                    formFieldArr={formFieldObj.subFields}
                    participantState={participantState}
                    setParticipantState={setParticipantState}
                    participantFieldArr={participantFieldObj.subFields}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    submitAttempts={submitAttempts}
                    statePath={statePath}
                    parentVal={parentVal}
                    disabled={disabled}
                />
            }
        </div>
    )
}