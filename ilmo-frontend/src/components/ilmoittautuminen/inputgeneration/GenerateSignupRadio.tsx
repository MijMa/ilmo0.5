
import "src/styles/components/smallUI/formradio.css"
import { Osallistuja } from "src/types/participant-types";
import { useEffect, useState } from "react";
import { CreateSubfieldsParticipant } from "../CreateSubfieldsParticipant";
import { Ilmoittautumislomake } from "src/types/form-types";
import { useUnmountInput } from "src/utils/hooks/useUnmountInput";
import { SignupRadioOption } from "./SignupRadioOption";
import { participantValidatorMap } from "src/tests&data/validation/participantValidatorMap";

interface SignupRadioProps {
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
    disabled?: boolean;
};

//Radio button to be used in CreateViewParticipant
//Huom; valinta-vaihtoehdot tulevat value parametrista joka useimmiten juonnetaan formstatesta,
// state ja setstate taas edustavat tallennettavaa dataa(participantstate)
const SignupRadio: React.FC<SignupRadioProps> = ({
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
    disabled = false,
}) => {
    
    useUnmountInput(setErrorState, statePath)

    //The labels of the radio group
    const shiftedLabels = formFieldObj.label.slice(1); //Take the first cell off. (the label of the radio group)
    const [checkedString, setCheckedString] = useState<string>("");
    const groupFilled = groupBoolMap?.get(formFieldObj);        
    const hasError = (Object.keys(errorState).includes(statePath));
    const [hasEmptiedAfterTyping, setHasEmptied] = useState(false);
    const [hasTyped, setHasTyped] = useState(false);

    //This ensures that validators run after the state(selected radio option)
    // has changed. If this were to be a part of onchange/onclick,
    // validators would run on last selected value as state changes are batched
    useEffect(() => {
        formFieldObj.validators && 
        participantValidatorMap(
            checkedString,
            formFieldObj.validators,
            statePath,
            setErrorState
        );
    }, [checkedString, submitAttempts]);
    useEffect(() => {
        setHasTyped(false);
        setHasEmptied(false);
    }, [submitAttempts]);

    //Logiikka: on painanut submit n errori on errorstatessa n kenttää ei ole tyhjätty errorin jälkeen
    const showErrorText = (submitAttempts != 0) && hasError && !hasEmptiedAfterTyping;
    //Logiikka: on painanut submit n errori on errorstatessa n kenttää ei ole tyhjätty errorin jälkeen
    const showErrorBorder = (submitAttempts != 0) && hasError && !hasEmptiedAfterTyping;
    const classes = " " + [
        (participantFieldObj.value === "") && "form-input-base",
        (showErrorBorder && hasTyped) && "error-border-yellow",
        (showErrorBorder && !hasTyped) && "error-border-red",
        (disabled === true || groupFilled) && "admin-input-readmode"
    ].filter(Boolean).join(" ");    
    const containerClasses = ("opens" in formFieldObj && formFieldObj.opens !== undefined) 
        ? " subfield"
        : "";

    return(
        <div className={"form-input-container" + containerClasses}>
            <label className="form-label">
                {formFieldObj.label[0] + ((formFieldObj.validators?.length !== 0) ? "*" : "")}
            </label>

            <div>
                <div className="signup-radio-div">
                    <ul className="radio-list">
                        {
                        (Array.isArray(shiftedLabels)) ?
                            shiftedLabels.map((_, index) => 
                                <SignupRadioOption
                                    key={index}
                                    index={index}
                                    formFieldObj={formFieldObj}
                                    participantState={participantState}
                                    setParticipantState={setParticipantState}
                                    statePath={statePath} 
                                    
                                    classes={classes}
                                    checkedString={checkedString}
                                    setCheckedString={setCheckedString}
                                    groupFilled={groupFilled}
                                    setHasEmptied={setHasEmptied}
                                    setHasTyped={setHasTyped}
                                    shiftedLabels={shiftedLabels}
                                    disabled={disabled}
                                />
                            )
                            : <>Error when rendering radio buttons</>
                        }
                    </ul>
                </div>
            </div>
            {showErrorText && 
                <div className='validation-error'>{errorState[statePath]}</div>
            }
            {(!!parentVal && ("subFields" in formFieldObj) && "subFields" in participantFieldObj) &&
                <CreateSubfieldsParticipant
                    formState={formState}
                    formFieldArr={formFieldObj.subFields}
                    participantState={participantState}
                    setParticipantState={setParticipantState}
                    participantFieldArr={participantFieldObj.subFields}
                    statePath={statePath}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    submitAttempts={submitAttempts}
                    parentVal={parentVal}
                />
        }
        </div>
    );
}

export default SignupRadio;