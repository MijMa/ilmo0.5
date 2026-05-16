
import "src/styles/smallUI/formradio.css"
import handleChangeSignupRadio from "src/handlers/formHandlers/handleChangeSignupRadio";
import { osallistuja } from "src/types/participant-types";
import { useEffect, useState } from "react";
import { CreateSubfieldsParticipant } from "../ilmoittautuminen/CreateSubfieldsParticipant";
import { ilmoittautumislomake } from "src/types/form-types";
import { participantValidate } from "src/tests&data/validation/validators";

interface SignupRadioProps {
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
    subFields?: boolean,
    disabled?: boolean;
    validators?: string[],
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
    hasSubmitted,
    setHasSubmitted,
    disabled = false,
    subFields,
    validators,
}) => {

    //The labels of the radio group
    const shiftedLabels = formFieldObj.label.slice(1); //Take the first cell off. (the label of the radio group)
    const [checkedString, setCheckedString] = useState<string[]>([]);

    //This ensures that validators run after the state(selected radio option)
    // has changed. If this were to be a part of onchange/onclick,
    // validators would run on last selected value as state changes are batched
    useEffect(() => {
        validators && 
        participantValidate(
            checkedString[0],
            formFieldObj.validators,
            statePath,
            setErrorState
        );
    }, [checkedString, hasSubmitted]);
    useEffect(() => {
        setHasTyped(false);
        setHasEmptied(false);
    }, [hasSubmitted]);

    const hasError = (Object.keys(errorState).includes(statePath));
    const [hasTyped, setHasTyped] = useState(false);
    const [hasEmptiedAfterTyping, setHasEmptied] = useState(false);

    //Logiikka: on painanut submit n errori on errorstatessa n kenttää ei ole tyhjätty errorin jälkeen
    const showErrorBorder = (hasSubmitted != null) && hasError && !hasEmptiedAfterTyping;
    const showErrorText = (hasSubmitted != null) && hasError && !hasEmptiedAfterTyping;

    const classes = " " + [
        (participantFieldObj.value[0] === "") && "form-input-base",
        (showErrorBorder && hasTyped) && "error-border-yellow",
        (showErrorBorder && !hasTyped) && "error-border-red",
    ].filter(Boolean).join(" ");
    const containerClasses = (subFields === false) ? " subfield" : "";

    return(
        <div className={"form-input-container" + containerClasses}>
            <label className="form-label">
                {formFieldObj.label[0] + ((validators?.length !== 0) ? "*" : "")}
            </label>

            <div>
                <div className="signup-radio-div">
                    <ul className="radio-list">
                    {(Array.isArray(shiftedLabels)) ? shiftedLabels.map((_, index) => {

                        //Evaluated before click, changed on next render
                        const checked = shiftedLabels[index] === checkedString[0];

                        return(
                            <li key={index} className="radio-li">
                                <label 
                                    className={checked ? ("radio-li-container" + " " + "radio-container-selected") : 
                                                        ("radio-li-container" + " " + "radio-container-unselected")
                                                        + classes
                                    }
                                    htmlFor={index.toString()}
                                >
                                    <input
                                        name={"" + formFieldObj.order} //Huom, sama kaikille ryhmässä, ryhmittää labelit
                                        id={index.toString()} //Tämä linkitystä varten, eri per radio button (for-määrre)
                                        className={"radio-input" + " "
                                            + (checked ? "radio-input-selected" : "radio-input-unselected")}
                                        checked={checked}
                                        type={"radio"}
                                        value={checkedString[0]}
                                        onChange={(e) => {
                                            handleChangeSignupRadio({
                                                e,
                                                state: participantState,
                                                setState: setParticipantState,
                                                statePath: statePath,
                                            })
                                        }}
                                        onClick={(e) => {
                                            if (checked) {
                                                setCheckedString([""])
                                                handleChangeSignupRadio({ 
                                                    e,
                                                    state: participantState,
                                                    setState: setParticipantState,
                                                    statePath: statePath,
                                                });
                                            } else {
                                                setCheckedString([shiftedLabels[index]])
                                            }
                                            setHasTyped(true);
                                            (!!checkedString[0] === false) && setHasEmptied(true) //Olettaa implisiittisesti että käyttäjä kirjoittanut ja sitten tyhjännyt koska onchangessa
                                        }}
                                        onKeyDown={(e) => {
                                            if (checked) {
                                                return;
                                            }
                                            const key = (e as React.KeyboardEvent).key;
                                            if (key === " " || key === "Enter") {
                                                e.preventDefault();
                                                if (checked) {
                                                    setCheckedString([""])
                                                    handleChangeSignupRadio({ 
                                                        e,
                                                        state: participantState,
                                                        setState: setParticipantState,
                                                        statePath: statePath
                                                    });
                                                } else setCheckedString([shiftedLabels[index]]);
                                            }
                                        }}
                                        disabled={disabled}
                                    />
                                    <div className="form-label-radio">{shiftedLabels[index]}</div>
                                </label>
                            </li>
                            )
                        })
                    : <>Error when rendering radio buttons</>
                    }
                    </ul>
                </div>
            </div>
            {showErrorText && 
                <div className='validation-error'>{errorState[statePath]}</div>
            }
            {(subFields && formFieldObj.subFields !== undefined && participantFieldObj.subFields !== undefined) &&
                <CreateSubfieldsParticipant
                    formState={formState}
                    formFieldArr={formFieldObj.subFields}
                    participantState={participantState}
                    setParticipantState={setParticipantState}
                    participantFieldArr={participantFieldObj.subFields}
                    statePath={statePath}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    hasSubmitted={hasSubmitted}
                    setHasSubmitted={setHasSubmitted}
                    subFields={false}
                />
        }
        </div>
    );
}

export default SignupRadio;