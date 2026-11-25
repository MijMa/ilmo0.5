import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";

import { handleChangeParticipant } from "src/handlers/formHandlers/3handleChangeParticipant";
import { participantValidatorMap } from "src/tests&data/validation/participantValidatorMap";
import { CreateSubfieldsParticipant } from "../CreateSubfieldsParticipant";
import { useEffect, useState } from "react";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

import "src/styles/components/smallUI/forminput.css"
import { useUnmountInput } from "src/utils/hooks/useUnmountInput";

type generatePTextAreaProps = {
    formState: Ilmoittautumislomake,
    formFieldObj: Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    participantFieldObj: Osallistuja["answers"][0] | Osallistuja["answers"][0]["subFields"][0],
    statePath: string,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    submitAttempts: number,
    placeholder?: string,
    parentVal?: string | boolean | number,
    groupBoolMap?: Map<object, boolean>,
    subFieldIndex?: number,
    disabled?: boolean,
};

export const GeneratePTextArea: React.FC<generatePTextAreaProps> = ({
    formState,
    formFieldObj,
    participantState, 
    setParticipantState,
    participantFieldObj,
    statePath,
    errorState,
    setErrorState,
    submitAttempts,
    placeholder,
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
        (participantFieldObj.value[0] === "") && "form-textarea-base",
        (showErrorBorder && hasTyped) && "error-border-yellow",
        (showErrorBorder && !hasTyped) && "error-border-red",
        (disabled === true || groupFilled) && "admin-input-readmode"
    ].filter(Boolean).join(" ");
    const containerClasses = ("opens" in formFieldObj && formFieldObj.opens !== undefined) 
        ? " subfield"
        : "";

    return (
        <div className={"form-input-container" + containerClasses} key={formFieldObj.order}>
            <label className="form-label">{formFieldObj.label[0] + ((formFieldObj.validators?.length !== 0) ? "*" : "")}</label>
                <textarea 
                    name={formFieldObj.order.toString()}
                    className={"form-textarea" + classes}
                    placeholder={placeholder}
                    value={(subFieldIndex === undefined) ? //If undefined, assume no subfields. Better syntax blocked by tsx comp
                        participantState.answers[participantFieldObj.order].value :
                        participantState.answers[participantFieldObj.order].subFields[subFieldIndex].value
                    }
                    onChange={(e) => {
                        handleChangeParticipant(
                            e,
                            participantState,
                            setParticipantState,
                            statePath,
                        )
                        formFieldObj.validators && 
                        participantValidatorMap(
                            e.target.value,
                            formFieldObj.validators,
                            statePath,
                            setErrorState
                        )
                        setHasTyped(true)
                        e.target.value === "" && setHasEmptied(true) //Olettaa implisiittisesti että käyttäjä kirjoittanut ja sitten tyhjännyt koska onchangessa
                    }}
                    rows={3}
                    cols={50}
                    onBlur={(e) => formFieldObj.validators && participantValidatorMap(e.target.value, formFieldObj.validators, statePath, setErrorState)}
                    disabled={disabled || groupFilled}
                />
            {showErrorText && (Object.keys(errorState).includes(statePath)) && 
                <div className={hasTyped ? 'validation-error yellowerror' : 'validation-error'}>{errorState[statePath]}</div>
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
                />
            }
        </div>
    )
}