import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";

import { handleChangeParticipant } from "src/handlers/formHandlers/3handleChangeParticipant";
import { participantValidate } from "src/tests&data/validation/validators";
import { CreateSubfieldsParticipant } from "../CreateSubfieldsParticipant";
import { useEffect, useState } from "react";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

type generatePTextAreaProps = {
    formState: ilmoittautumislomake,
    formFieldObj: Omit<ilmoittautumislomake["fields"][0], "subFields"> & Partial<Pick<ilmoittautumislomake["fields"][0], "subFields">>,
    participantState: osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<osallistuja>>,
    participantFieldObj: Omit<osallistuja["answers"][0], "subFields"> & Partial<Pick<osallistuja["answers"][0], "subFields">>,
    statePath: string,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    hasSubmitted: boolean | undefined,
    setHasSubmitted: React.Dispatch<React.SetStateAction<boolean | undefined>>,
    placeholder?: string,
    disabled?: boolean,
    subFields?: boolean,
    subFieldIndex?: number,
    validators?: string[],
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
    hasSubmitted,
    setHasSubmitted,
    validators,
    placeholder,
    disabled,
    subFields,
    subFieldIndex
}) => {

        //The following error and class logic could be hidden behind a hook that provides classes
        const hasError = (Object.keys(errorState).includes(statePath));
        const [hasTyped, setHasTyped] = useState(false);
        const [hasEmptiedAfterTyping, setHasEmptied] = useState(false);
    
        //Logiikka: on painanut submit n errori on errorstatessa n kenttää ei ole tyhjätty errorin jälkeen
        const showErrorBorder = (hasSubmitted != null) && hasError && !hasEmptiedAfterTyping;
        const showErrorText = (hasSubmitted != null) && hasError && !hasEmptiedAfterTyping;
    
        useEffect(() => {
            setHasTyped(false);
            setHasEmptied(false);

            validators && 
                participantValidate(
                    getValueByStatePath(participantState, statePath)[0],
                    formFieldObj.validators,
                    statePath,
                    setErrorState
                )
        }, [hasSubmitted]);
    
        const classes = " " + [
            (participantFieldObj.value[0] === "") && "form-textarea-base",
            (showErrorBorder && hasTyped) && "error-border-yellow",
            (showErrorBorder && !hasTyped) && "error-border-red",
        ].filter(Boolean).join(" ");
        const containerClasses = (subFields === false) ? " subfield" : "";

    return (
        <div className={"form-input-container" + containerClasses} key={formFieldObj.order}>
            <label className="form-label">{formFieldObj.label[0] + ((validators?.length !== 0) ? "*" : "")}</label>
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
                        validators && 
                        participantValidate(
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
                    onBlur={(e) => validators && participantValidate(e.target.value, validators, statePath, setErrorState)}
                    disabled={disabled}
                />
            {showErrorText && (Object.keys(errorState).includes(statePath)) && 
                <div className={hasTyped ? 'validation-error yellowerror' : 'validation-error'}>{errorState[statePath]}</div>
            }
            {(subFields && (formFieldObj.subFields !== undefined) && participantFieldObj.subFields !== undefined) &&
                <CreateSubfieldsParticipant 
                    formState={formState}
                    formFieldArr={formFieldObj.subFields}
                    participantState={participantState}
                    setParticipantState={setParticipantState}
                    participantFieldArr={participantFieldObj.subFields}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    hasSubmitted={hasSubmitted}
                    setHasSubmitted={setHasSubmitted}
                    statePath={statePath}
                    subFields={false}
                />
            }
        </div>
    )
}