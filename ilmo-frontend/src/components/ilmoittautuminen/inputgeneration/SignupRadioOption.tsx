import handleChangeSignupRadio from "src/handlers/formHandlers/handleChangeSignupRadio";
import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";

type SignupRadioOptionProps = {
    index: number,
    formFieldObj: Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    statePath: string,

    classes: string;
    checkedString: string;
    setCheckedString: React.Dispatch<React.SetStateAction<string>>,
    groupFilled: boolean | undefined,
    setHasEmptied: React.Dispatch<React.SetStateAction<boolean>>,
    setHasTyped: React.Dispatch<React.SetStateAction<boolean>>
    shiftedLabels: string[],
    disabled?: boolean;
};

export const SignupRadioOption: React.FC<SignupRadioOptionProps> = ({
    index,
    formFieldObj,
    participantState, 
    setParticipantState,
    statePath,

    classes,
    checkedString,
    setCheckedString,
    groupFilled,
    setHasEmptied,
    setHasTyped,
    shiftedLabels,
    disabled = false,
}) => {

    //Evaluated before click, changed on next render
    const checked = shiftedLabels[index] === checkedString;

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
                    //The option's own text. handleChangeSignupRadio stores this value as the answer
                    value={shiftedLabels[index]}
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
                            setCheckedString("")
                            handleChangeSignupRadio({ 
                                e,
                                state: participantState,
                                setState: setParticipantState,
                                statePath: statePath,
                            });
                        } else {
                            setCheckedString(shiftedLabels[index])
                        }
                        setHasTyped(true);
                        (!!checkedString === false) && setHasEmptied(true) //Olettaa implisiittisesti että käyttäjä kirjoittanut ja sitten tyhjännyt koska onchangessa
                    }}
                    onKeyDown={(e) => {
                        if (checked) {
                            return;
                        }
                        const key = (e as React.KeyboardEvent).key;
                        if (key === " " || key === "Enter") {
                            e.preventDefault();
                            if (checked) {
                                setCheckedString("")
                                handleChangeSignupRadio({ 
                                    e,
                                    state: participantState,
                                    setState: setParticipantState,
                                    statePath: statePath
                                });
                            } else {
                                setCheckedString(shiftedLabels[index]);
                                //preventDefault above stops onChange, so store the answer here
                                handleChangeSignupRadio({
                                    e,
                                    state: participantState,
                                    setState: setParticipantState,
                                    statePath: statePath
                                });
                            }
                        }
                    }}
                    disabled={disabled || groupFilled}
                />
                <div className="form-label-radio">{shiftedLabels[index]}</div>
            </label>
        </li>
    )
}