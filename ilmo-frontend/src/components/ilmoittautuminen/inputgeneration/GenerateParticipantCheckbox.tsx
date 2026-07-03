import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";

import { participantValidate } from "src/tests&data/validation/validators";
import { CreateSubfieldsParticipant } from "../CreateSubfieldsParticipant";
import { handleChangeCheckbox } from "src/handlers/formHandlers/handleChangeCheckbox";
import { useEffect, useState } from "react";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

type GenerateParticipantCheckboxProps = {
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
    disabled?: boolean,
    subFields?: boolean,
    subFieldIndex?: number,
    validators?: string[],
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
    hasSubmitted,
    setHasSubmitted,
    validators,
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
        (showErrorBorder && hasTyped) && "error-border-yellow",
        (showErrorBorder && !hasTyped) && "error-border-red",
    ].filter(Boolean).join(" ");
    const containerClasses = (subFields === false) ? " subfield" : "";

    return (
        <div className={"form-input-container" + containerClasses} key={formFieldObj.order}>
            <div className="checkbox-div">
                <label className={"label-checkbox-container"}>
                    <input
                        name={formFieldObj.order.toString()}
                        type="checkbox"
                        className={"form-input-checkbox" + classes}
                        value={(subFieldIndex === undefined) ? //If undefined, assume no subfields. Better syntax blocked by tsx comp
                            participantState.answers[participantFieldObj.order].value[0] :
                            participantState.answers[participantFieldObj.order].subFields[subFieldIndex].value[0]
                        }
                        checked={participantState.answers[participantFieldObj.order].value[0] === "true"}
                        onChange={(e) => { //Called natively by browser on user click which invokes: click, input, change
                            handleChangeCheckbox( //Handles change between true/false to state
                                e,
                                participantState,
                                setParticipantState,
                                statePath
                            );
                            validators && 
                                participantValidate(
                                    JSON.stringify(e.target.checked), //Huom e.target.value & participantState.answers[participantFieldObj.order]
                                    formFieldObj.validators,
                                    statePath,
                                    setErrorState
                                )
                            setHasTyped(true)
                            e.target.checked === false && setHasEmptied(true) //Olettaa implisiittisesti että käyttäjä kirjoittanut ja sitten tyhjännyt koska onchangessa
                        }}
                        disabled={disabled}
                    />
                    <span className="form-label">{formFieldObj.label[0] + ((validators?.length !== 0) ? "*" : "")}</span>
                </label>
            </div>
            {(showErrorText) &&
                <div className='validation-error'>{errorState[statePath]}</div>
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