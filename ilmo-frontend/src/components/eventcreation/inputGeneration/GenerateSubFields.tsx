import { ilmoittautumislomake } from "src/types/form-types";
import GenerateAdminInput from "./form/GenerateAdminInput";
import GenerateNameMail from "./form/GenerateName&Mail";
import GenerateCheckbox from "./form/GenerateCheckbox";
import GenerateTextArea from "./form/GenerateTextArea";
import GenerateHeader from "./form/GenerateHeader";
import GenerateDiv from "./form/GenerateDiv";
import GenerateRadio from "./form/GenerateRadio";


type GenerateFormInputProps = {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    labelnum: number,
    statePath: string,
    noControls?: boolean,
    disableinputs?: boolean,
    subFields?: boolean,
};

//This could be CreateEditableFields but now it's just a simplified and more readable version of it
const GenerateSubFields: React.FC<GenerateFormInputProps> = ({
    state, 
    setState,
    errorState,
    setErrorState,
    labelnum,
    statePath,
    noControls,
    disableinputs,
    subFields, //Will this field have subfields? (false)
}) => {
    
    let subLabelNum = 0;
    const subFieldsList: ilmoittautumislomake["fields"][0]["subFields"] = state.fields[labelnum - 1].subFields ?? [];

    //0 is falsy
    if (!!subFieldsList.length === true) return(
        <>
            {subFieldsList.map((listObj: ilmoittautumislomake["fields"][0]["subFields"][0], key: number) => {
                subLabelNum = subLabelNum + 1;
                if (listObj.type === "email" || listObj.type === "name") return(
                    <GenerateNameMail
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        statePath={statePath + ".subFields." + key}
                        labelnum={subLabelNum}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subField={subFields}
                    />
                )
                else if (listObj.type === "input") return(
                    <GenerateAdminInput
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        labelnum={subLabelNum}
                        statePath={statePath + ".subFields." + key}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={subFields}
                    />
                )
                else if (listObj.type === "checkbox") return(
                    <GenerateCheckbox
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        labelnum={subLabelNum}
                        statePath={statePath}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={subFields}
                    />
                )
                else if (listObj.type === "textarea") return(
                    <GenerateTextArea
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        statePath={statePath + ".subFields." + key}
                        labelnum={subLabelNum}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={subFields}
                    />
                )
                else if (listObj.type === "header") return(
                    <GenerateHeader
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        statePath={statePath + ".subFields." + key}
                        labelnum={subLabelNum}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={subFields}
                    />
                )
                else if (listObj.type === "div") return(
                    <GenerateDiv
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        statePath={statePath + ".subFields." + key}
                        labelnum={subLabelNum}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={subFields}
                    />
                )
                else if (listObj.type === "radio") return(
                    <GenerateRadio
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        statePath={statePath + ".subFields." + key}
                        labelnum={subLabelNum}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={subFields}
                    />
                )
                else return (
                    <div>INVALID FIELD INPUT</div>
                )
            })}
        </>
    )
}

export default GenerateSubFields;