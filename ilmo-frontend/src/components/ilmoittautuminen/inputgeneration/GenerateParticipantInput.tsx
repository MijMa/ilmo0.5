import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";

import { handleChangeParticipant } from "src/handlers/formHandlers/3handleChangeParticipant";
import { participantValidatorMap } from "src/tests&data/validation/participantValidatorMap";
import { CreateSubfieldsParticipant } from "../CreateSubfieldsParticipant";
import { useEffect, useState } from "react";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

import "src/styles/components/smallUI/forminput.css"
import { useUnmountInput } from "src/utils/hooks/useUnmountInput";

type GenerateParticipantInputProps = {
    formState: Ilmoittautumislomake,
    formFieldObj: Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    participantFieldObj: Osallistuja["answers"][0] | Osallistuja["answers"][0]["subFields"][0],
    statePath: string, //Path to object in answers state
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    submitAttempts: number,
    placeholder?: string,
    parentVal?: string | boolean | number, //truthy parentval check for (opens? and subfields) rendering
    groupBoolMap?: Map<object, boolean>,
    disabled?: boolean,
};

export const GenerateParticipantInput: React.FC<GenerateParticipantInputProps> = ({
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
    disabled,
}) => {

    useUnmountInput(setErrorState, statePath);
    const groupFilled = groupBoolMap?.get(formFieldObj); //Note, breaks easily if kentätfields is modified(refs change)

    //The following error and class logic could be hidden behind a hook that provides classes, include the end of onchange
    const hasError = (Object.keys(errorState).includes(statePath));
    const [hasTyped, setHasTyped] = useState(false);
    const [hasEmptiedAfterTyping, setHasEmptied] = useState(false);

    //Logiikka: on painanut submit n errori on errorstatessa n kenttää ei ole tyhjätty errorin jälkeen
    const showErrorBorder = (submitAttempts != 0) && hasError && !hasEmptiedAfterTyping;
    const showErrorText = (submitAttempts != 0) && hasError && !hasEmptiedAfterTyping;

    //Validaattorit ajaa kun komponentti mountataan, asettaen erroreja errorstateen, 
    // errorit näytetään vasta submitin yhteydessä
    useEffect(() => {
        setHasTyped(false);
        setHasEmptied(false);

        formFieldObj.validators && //validation is also ran after submit, affects cases where submission is done without touching inputs
        participantValidatorMap(
            getValueByStatePath(participantState, statePath),
            formFieldObj.validators,
            statePath,
            setErrorState
        )
    }, [submitAttempts]);

    const classes = " " + [
        (participantFieldObj.value[0] === "") && "form-input-base",
        (showErrorBorder && hasTyped) && "error-border-yellow",
        (showErrorBorder && !hasTyped) && "error-border-red",
        (disabled === true || groupFilled) && "admin-input-readmode"
    ].filter(Boolean).join(" ");
    const containerClasses = ("opens" in formFieldObj && formFieldObj.opens !== undefined) 
        ? " subfield"
        : "";
    
    return (
        <div className={"form-input-container" + containerClasses} key={formFieldObj.order}> 
            <label className="form-label">
                {formFieldObj.label[0] + ((formFieldObj.validators?.length !== 0) ? "*" : "")}
            </label>
            <div>
                <input
                    name={formFieldObj.order.toString()}
                    type={formFieldObj.type}
                    className={"form-input" + classes}
                    placeholder={placeholder ?? ""}
                    value={participantFieldObj.value}
                    onChange={(e) => {
                        handleChangeParticipant(
                            e,
                            participantState,
                            setParticipantState,
                            statePath,
                        )
                        participantValidatorMap(
                            e.target.value,
                            formFieldObj.validators,
                            statePath,
                            setErrorState
                        )
                        setHasTyped(true)
                        e.target.value === "" && setHasEmptied(true) //Olettaa implisiittisesti että käyttäjä kirjoittanut ja sitten tyhjännyt koska onchangessa
                    }}
                    onBlur={(e) => formFieldObj.validators && participantValidatorMap(
                        e.target.value, formFieldObj.validators, statePath, setErrorState
                    )}
                    disabled={disabled || groupFilled}
                />
            </div>
            {(showErrorText) && 
                <div
                    className={hasTyped ? 'validation-error yellowerror' : 'validation-error'}>{errorState[statePath]}
                </div>
            }
            {(("subFields" in formFieldObj) && "subFields" in participantFieldObj) &&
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
                    groupBoolMap={groupBoolMap}
                />
            }
        </div>
    )
}