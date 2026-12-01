import "src/styles/components/smallUI/admininput.css";
import { Ilmoittautumislomake } from "src/types/form-types";
import GenerateFormInput from "./inputGeneration/form/GenerateFormInput";
import GenerateNameMail from "./inputGeneration/form/GenerateName&Mail";
import GenerateCheckbox from "./inputGeneration/form/GenerateCheckbox";
import GenerateTextArea from "./inputGeneration/form/GenerateTextArea";
import GenerateHeader from "./inputGeneration/form/GenerateHeader";
import GenerateDiv from "./inputGeneration/form/GenerateDiv";
import GenerateRadio from "./inputGeneration/form/GenerateRadio";

interface editablefieldstypes {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
    noControls?: boolean,
    disableinputs?: boolean,
    setZindex?: React.Dispatch<React.SetStateAction<number>>;
    setPointerEvents?: React.Dispatch<React.SetStateAction<React.CSSProperties["pointerEvents"]>>,
    setDraggedIndex?: React.Dispatch<React.SetStateAction<number | undefined>>,
    handleBlur?: (event: FocusEvent) => void; //used to hide orderingbounds
}

/*    
    Komponenttia käytetään tapahtuman luonnin 2. vaiheessa (FormLayoutCreation) ja overlayssä (form-välilehti)
    
    Note: CreateOrderingBounds is dependent on the first level of elements rendered by this component
*/
const CreateEditableFields: React.FC<editablefieldstypes> = ({
    state, 
    setState,
    errorState,
    setErrorState,
    noControls,
    disableinputs,
    setZindex = () => {}, //defaulting to empty functions if no parameter is provided (overlay)
    setPointerEvents = () => {},
    setDraggedIndex = () => {},
    handleBlur = () => {}
}) => {
    let labelnum = 0;
    const kentatLista = state.fields;
    
    console.log("CreateEditableFields state: ", state);
    
    return (
        <>
            {kentatLista.map((listObj: Ilmoittautumislomake["fields"][0], key: number) => {
                labelnum = labelnum +1;
                if (listObj.type === "email" || listObj.type === "name") return(
                    <GenerateNameMail
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        labelnum={labelnum}
                        statePath={"state.fields." + (labelnum - 1)}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                    />
                )
                else if (listObj.type === "input") return(
                    <GenerateFormInput
                        key={key}
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        listObj={listObj}
                        labelnum={labelnum}
                        statePath={"state.fields." + (labelnum - 1)}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        subFields={true}
                        validators={["required"]}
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
                        labelnum={labelnum}
                        statePath={"state.fields." + (labelnum - 1)}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        subFields={true}
                        validators={["required"]}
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
                        labelnum={labelnum}
                        statePath={"state.fields." + (labelnum - 1)}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        subFields={true}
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
                        statePath={"state.fields." + (labelnum - 1)}
                        labelnum={labelnum}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        subFields={true}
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
                        labelnum={labelnum}
                        statePath={"state.fields." + (labelnum - 1)}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        subFields={true}
                        validators={["checkboxrequired"]}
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
                        labelnum={labelnum}
                        statePath={"state.fields." + (labelnum - 1)}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        subFields={true}
                        validators={["required"]}
                    />
                )
                else return (
                    <div key={key}>INVALID FIELD INPUT</div>
                )
            })}
        </>
    )
};

export default CreateEditableFields;