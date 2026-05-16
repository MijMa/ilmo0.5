import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import SignupRadio from "../smallUI/SignupRadio";
import { GenerateParticipantInput } from "./inputgeneration/GenerateParticipantInput";
import { GeneratePTextArea } from "./inputgeneration/GenerateParticipantTextarea";
import { GenerateParticipantCheckbox } from "./inputgeneration/GenerateParticipantCheckbox";

interface CreateSubfieldsParticipantProps {
    formState: ilmoittautumislomake,
    formFieldArr: ilmoittautumislomake["fields"][0]["subFields"],
    participantState: osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<osallistuja>>,
    participantFieldArr: osallistuja["answers"][0]["subFields"],
    statePath: string,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    hasSubmitted: boolean | undefined,
    setHasSubmitted: React.Dispatch<React.SetStateAction<boolean | undefined>>,
    subFields: boolean,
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
    hasSubmitted,
    setHasSubmitted,
    subFields = false, //will the field have subfields? (false since we're just allowing 1st level)
    disabled = false,
    titleless = false,
}) => {
    if (formFieldArr.length > 0) {
        return formFieldArr.map((subfieldFormObj: ilmoittautumislomake["fields"][0]["subFields"][0], subFieldIndex) => {
            if (
                subfieldFormObj.type === "input"
            ) {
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
                        hasSubmitted={hasSubmitted}
                        setHasSubmitted={setHasSubmitted}
                        disabled={disabled}
                        subFields={subFields}
                        validators={subfieldFormObj.validators}
                    />
                )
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
                    hasSubmitted={hasSubmitted}
                    setHasSubmitted={setHasSubmitted}
                    placeholder=""
                    disabled={disabled}
                    subFields={subFields}
                    validators={subfieldFormObj.validators}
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
                    hasSubmitted={hasSubmitted}
                    setHasSubmitted={setHasSubmitted}
                    disabled={disabled}
                    subFields={subFields}
                    validators={subfieldFormObj.validators}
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
                        hasSubmitted={hasSubmitted}
                        setHasSubmitted={setHasSubmitted}
                        disabled={disabled}
                        subFields={subFields}
                        validators={subfieldFormObj.validators}
                    />
            );
            return ( //Fallback
                <div key={subFieldIndex}>INVALID FIELD INPUT</div>
            );
        })
    };
}

export { CreateSubfieldsParticipant };