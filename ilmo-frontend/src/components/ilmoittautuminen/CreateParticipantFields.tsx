import SignupRadio from "src/components/ilmoittautuminen/inputgeneration/GenerateSignupRadio";
import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";
import { removeFormTitles } from "src/utils/removeFormTitles";
import { CreateSubfieldsParticipant } from "./CreateSubfieldsParticipant";
import { GenerateParticipantInput } from "./inputgeneration/GenerateParticipantInput";
import { GeneratePTextArea } from "./inputgeneration/GenerateParticipantTextarea";
import { GenerateParticipantCheckbox } from "./inputgeneration/GenerateParticipantCheckbox";
import "src/styles/components/smallUI/labels.css"
import "src/styles/components/formcreation/eventcreation.css" //header, textdiv
import { calculateAllowedGroups } from "./calculateAllowedGroups";

interface CreateParticipantFieldsProps {
    formState: Ilmoittautumislomake,
    participantState: Osallistuja,
    setState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    submitAttempts: number,
    disabled?: boolean,
    titleless?: boolean
}

/*
    Ottaa formstaten ja participantstaten ja luo näkymän osallistujan vastauksien muokkaamiseksi

    Formstate on mukana jotta input-kentät voidaan esittää niiden tyypin mukaisesti
        ja jotta radio buttonien kaikki vaihtoehdot voi näyttää (participantstate tallentaa vain valitun radiobuttonin)
    Handlerit muokkaavat participantstatea

    Formstatessa on tallennettuna otsikot, participantstatessa ei

    Additional note: There are repeated elements here & @ subfields, needs refactor(create their own generatefield components)
*/
//Käytetään ilmoittautuminen -sivulla ja overlayn participant -sivulla
const CreateParticipantFields: React.FC<CreateParticipantFieldsProps> = ({
    formState,
    participantState,
    setState,
    errorState,
    setErrorState,
    submitAttempts,
    disabled = false,
    titleless = false,
}) => {

    //Did we wish the form structure to not have titles? - this is for admin overlay participant view
    var kentatArr: Ilmoittautumislomake["fields"] = [];
    const titlelessFormFields = removeFormTitles(formState).fields;
    let answersObjIndexIterable = -1; //starting at -1 because of upcoming increment at the start of the loop(at start for code clarity)
    if (titleless) {
        kentatArr = Object.values<Ilmoittautumislomake["fields"][0]>(titlelessFormFields)
    } else kentatArr = Object.values<Ilmoittautumislomake["fields"][0]>(formState.fields);

    const groupBoolMap: Map<object, boolean> = new Map();
    //Modifies the given groupBoolMap for disabling/enabling grouped inputs upon input.
    //TODO OPTIMIZE?, memoization etc. now reruns on every input keypress
    calculateAllowedGroups(groupBoolMap, participantState, kentatArr, "state.answers.", formState.fields);

    console.log("pstate:", participantState);
    console.log("fstate:", formState);
    console.log("errorstatep:", errorState);

    return(
        <>
            {kentatArr.map((FieldObj, formIndex: number) => {

                //Increment answers array index by 1 on each loop, 
                // reduce it by 1 on non-input fields to keep form input fields list matching answers list fields
                answersObjIndexIterable ++;
                const answersIndex = answersObjIndexIterable; //copy the primitive so that index isn't a oject reference

                if (FieldObj.type === "name") return (
                    <GenerateParticipantInput
                        key={formIndex}
                        formState={formState}
                        formFieldObj={formState.fields[formIndex]}
                        participantState={participantState}
                        setParticipantState={setState}
                        participantFieldObj={participantState.answers[answersIndex]}
                        statePath={"state.answers." + answersIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        placeholder="Etunimi Sukunimi"
                        parentVal={participantState.answers[answersIndex].value}
                        disabled={disabled}
                    />
                )
                else if (FieldObj.type === "email") return (
                    <GenerateParticipantInput
                        key={formIndex}
                        formState={formState}
                        formFieldObj={formState.fields[formIndex]}
                        participantState={participantState}
                        setParticipantState={setState}
                        participantFieldObj={participantState.answers[answersIndex]}
                        statePath={"state.answers." + answersIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        placeholder="postilaatikko@sahkoosoite.os"
                        parentVal={participantState.answers[answersIndex].value}
                        disabled={disabled}
                    />
                )
                else if (FieldObj.type === "input") return (
                    <GenerateParticipantInput
                        key={formIndex}
                        formState={formState}
                        formFieldObj={formState.fields[formIndex]}
                        participantState={participantState}
                        setParticipantState={setState}
                        participantFieldObj={participantState.answers[answersIndex]}
                        statePath={"state.answers." + answersIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        placeholder=""
                        parentVal={participantState.answers[answersIndex].value}
                        groupBoolMap={groupBoolMap}
                        disabled={disabled}
                    />
                )
                else if (FieldObj.type === "header" && !titleless) {
                    answersObjIndexIterable --;
                    return(
                        <div key={formIndex}>
                            <header
                                className="form-header"
                            >
                                {FieldObj.label}
                            </header>
                            <CreateSubfieldsParticipant
                                formState={formState}
                                formFieldArr={FieldObj.subFields}
                                participantState={participantState}
                                setParticipantState={setState}
                                participantFieldArr={participantState.answers}
                                statePath={"state.answers." + answersIndex + ".subFields"}
                                errorState={errorState}
                                setErrorState={setErrorState}
                                submitAttempts={submitAttempts}
                                parentVal={participantState.answers[answersIndex].value}
                                groupBoolMap={groupBoolMap}
                                disabled={disabled}
                                titleless={titleless}
                            />
                        </div>
                )}
                else if (FieldObj.type === "div" && !titleless) {
                    answersObjIndexIterable --;
                    return(
                        <div className="form-div-container" key={formIndex}>
                            <div className="form-text-div">{FieldObj.label}</div>
                            <CreateSubfieldsParticipant
                                formState={formState}
                                formFieldArr={FieldObj.subFields}
                                participantState={participantState}
                                setParticipantState={setState}
                                participantFieldArr={participantState.answers}
                                statePath={"state.answers." + answersIndex + ".subFields"}
                                errorState={errorState}
                                setErrorState={setErrorState}
                                submitAttempts={submitAttempts}
                                parentVal={participantState.answers[answersIndex].value}
                                groupBoolMap={groupBoolMap}
                                disabled={disabled}
                                titleless={titleless}
                            />
                        </div>
                )}
                else if (FieldObj.type === "textarea") return(
                    <GeneratePTextArea
                        key={formIndex}
                        formState={formState}
                        formFieldObj={formState.fields[formIndex]}
                        participantState={participantState}
                        setParticipantState={setState}
                        participantFieldObj={participantState.answers[answersIndex]}
                        statePath={"state.answers." + answersIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        placeholder=""
                        parentVal={participantState.answers[answersIndex].value}
                        groupBoolMap={groupBoolMap}
                        disabled={disabled}
                    />
                )
                else if (FieldObj.type === "checkbox") return(
                    <GenerateParticipantCheckbox
                        key={formIndex}
                        formState={formState}
                        formFieldObj={formState.fields[formIndex]}
                        participantState={participantState}
                        setParticipantState={setState}
                        participantFieldObj={participantState.answers[answersIndex]}
                        statePath={"state.answers." + answersIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        parentVal={participantState.answers[answersIndex].value}
                        groupBoolMap={groupBoolMap}
                        disabled={disabled}
                    />
                )
                else if (FieldObj.type === "radio") return(
                    <SignupRadio
                        key={formIndex}
                        formState={formState}
                        formFieldObj={formState.fields[formIndex]}
                        participantState={participantState}
                        setParticipantState={setState}
                        participantFieldObj={participantState.answers[answersIndex]}
                        statePath={"state.answers." + answersIndex}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        submitAttempts={submitAttempts}
                        parentVal={participantState.answers[answersIndex].value}
                        groupBoolMap={groupBoolMap}
                        disabled={disabled}
                    />
                );
                return ( //Fallback
                    <div key={formIndex}>INVALID FIELD INPUT</div>
                );
            })}
        </>
    )
}

export { CreateParticipantFields }