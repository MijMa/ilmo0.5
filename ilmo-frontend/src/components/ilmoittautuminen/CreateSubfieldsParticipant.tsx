import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";
import SignupRadio from "./inputgeneration/GenerateSignupRadio";
import { GenerateParticipantInput } from "./inputgeneration/GenerateParticipantInput";
import { GeneratePTextArea } from "./inputgeneration/GenerateParticipantTextarea";
import { GenerateParticipantCheckbox } from "./inputgeneration/GenerateParticipantCheckbox";

interface CreateSubfieldsParticipantProps {
    formState: Ilmoittautumislomake,
    formFieldArr: Ilmoittautumislomake["fields"][0]["subFields"],
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    participantFieldArr: Osallistuja["answers"][0]["subFields"],
    statePath: string,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    submitAttempts: number,
    parentVal?: string | boolean | number,
    groupBoolMap?: Map<object, boolean>,
    disabled?: boolean,
    titleless?: boolean,
}

const CreateSubfieldsParticipant: React.FC<CreateSubfieldsParticipantProps> = ({
    formState,
    formFieldArr,
    participantState, 
    setParticipantState,
    participantFieldArr,
    statePath,
    errorState,
    setErrorState,
    submitAttempts,
    parentVal = false, //will the field have subfields? (false since we're just allowing 1st level)
    groupBoolMap,
    disabled = false,
    titleless = false,
}) => {

    if (formFieldArr.length > 0) {
        return formFieldArr.map((subfieldFormObj: Ilmoittautumislomake["fields"][0]["subFields"][0], subFieldIndex) => {
            if (
                subfieldFormObj.type === "input"
            ) {
                //do not render if opens = true and parentvalue does not exist
                if (!(subfieldFormObj.opens && !parentVal)) {
                    return(
                        <GenerateParticipantInput
                            key={subFieldIndex}
                            formState={formState}
                            formFieldObj={subfieldFormObj}
                            participantState={participantState}
                            setParticipantState={setParticipantState}
                            participantFieldObj={participantFieldArr[subFieldIndex]}
                            statePath={statePath + ".subFields." + subFieldIndex}
                            errorState={errorState}
                            setErrorState={setErrorState}
                            submitAttempts={submitAttempts}
                            parentVal={parentVal}
                            groupBoolMap={groupBoolMap}
                            disabled={disabled}
                        />
                    )
                } else return;
            }
            else if (subfieldFormObj.type === "header" && !titleless) return(
                <div key={subFieldIndex}>
                    <header
                        className="form-header"
                    >
                        {subfieldFormObj.label}
                    </header>
                </div>
            )
            else if (subfieldFormObj.type === "div" && !titleless) return(
                <div className="form-div-container" key={subFieldIndex}>
                    <div className="form-text-div">{subfieldFormObj.label}</div>
                </div>
            )
            else if (subfieldFormObj.type === "textarea") return(
                <GeneratePTextArea
                    key={subFieldIndex}
                    formState={formState}
                    formFieldObj={subfieldFormObj}
                    participantState={participantState}
                    setParticipantState={setParticipantState}
                    participantFieldObj={participantFieldArr[subFieldIndex]}
                    statePath={statePath + ".subFields." + subFieldIndex}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    submitAttempts={submitAttempts}
                    placeholder=""
                    parentVal={parentVal}
                    disabled={disabled}
                />
            )
            else if (subfieldFormObj.type === "checkbox") return(
                <GenerateParticipantCheckbox
                    key={subFieldIndex}
                    formState={formState}
                    formFieldObj={subfieldFormObj}
                    participantState={participantState}
                    setParticipantState={setParticipantState}
                    participantFieldObj={participantFieldArr[subFieldIndex]}
                    statePath={statePath + ".subFields." + subFieldIndex}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    submitAttempts={submitAttempts}
                    parentVal={parentVal}
                    disabled={disabled}
                />            )
            else if (subfieldFormObj.type === "radio") return(
                    <SignupRadio
                        key={subFieldIndex}
                        formState={formState}
                        formFieldObj={subfieldFormObj}
                        participantState={participantState}
                        setParticipantState={setParticipantState}
                        participantFieldObj={participantFieldArr[subFieldIndex]}
                        statePath={statePath + ".subFields." + subFieldIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        parentVal={parentVal}
                        disabled={disabled}
                    />
            );
            return ( //Fallback
                <div key={subFieldIndex}>INVALID FIELD INPUT</div>
            );
        })
    };
}

export { CreateSubfieldsParticipant };