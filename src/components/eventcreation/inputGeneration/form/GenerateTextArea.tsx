import { handleChangeForm } from "src/handlers/formHandlers/2handleChangeForm";
import { Ilmoittautumislomake } from "src/types/form-types";
import RemoveFieldButton from "../../RemoveFieldButton";
import DragFieldButton from "../../DragFieldButton";
import GenerateSubFields from "../GenerateSubFields";
import { RequiredButton } from "../../RequiredButton";
import { formValidatorMap } from "src/tests&data/validation/formValidatorMap";
import { ControlGroupButton } from "../../ControlGroupButton";
import { OpensButton } from "../../OpensButton";


type GenerateTextAreaProps = {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    listObj: | Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    labelnum: number,
    statePath: string,
    noControls?: boolean,
    disableinputs?: boolean,
    setZindex?: React.Dispatch<React.SetStateAction<number>>;
    setPointerEvents?: React.Dispatch<React.SetStateAction<React.CSSProperties["pointerEvents"]>>,
    setDraggedIndex?: React.Dispatch<React.SetStateAction<number | undefined>>,
    handleBlur?: (event: FocusEvent) => void,
    subFields?: boolean,
    validators?: string[],
};

const GenerateTextArea: React.FC<GenerateTextAreaProps> = ({
    state, 
    setState,
    errorState,
    setErrorState,
    listObj,
    labelnum,
    statePath,
    noControls,
    disableinputs,
    setZindex = () => {},
    setPointerEvents = () => {},
    setDraggedIndex = () => {},
    handleBlur = () => {},
    subFields,
    validators,
}) => {

    return(
        <div className="form-input-container">
            <div className="form-label-container">
                <label className="form-label">{"Ison syötekentän otsikkoteksti " + labelnum}
                    <p className="nappi-ikonicredit">icon credit: meaicon @flaticon.com</p>
                    <RequiredButton 
                        statePath={statePath}
                        listObj={listObj}
                        state={state}
                        setState={setState}
                        disableinputs={disableinputs}
                        validator={validators?.[0]}
                    />
                </label>
                <ControlGroupButton 
                    path={statePath} 
                    groupnum={listObj.groupNumber} 
                    setState={setState}
                    disableinputs={disableinputs}
                />
                {("opens" in listObj && !subFields) && 
                <OpensButton path={statePath + ".opens"} opensVal={listObj.opens} setState={setState} disableInputs={disableinputs}/>}
            </div>                        
            <div className="createfields-container">
                {(noControls || !subFields) ? <></> :
                    <DragFieldButton
                        fieldIndex={labelnum}
                        className="dragbutton"
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                    />
                }
                <textarea 
                    name={String(listObj.order)}
                    className={disableinputs ? "form-textarea-readmode" : "form-textarea"} 
                    value={listObj.label}
                    onChange={(e) => {
                        handleChangeForm(statePath, e, setState )
                        formValidatorMap(
                            e.target.value,
                            ["formRequired"],
                            statePath,
                            setErrorState
                        )
                    }}
                    rows={3}
                    cols={50}
                    disabled={disableinputs}
                />
                {noControls ? <></> :
                        <>
                            <p className="nappi-ikonicredit">icon credit: Fathema Khanom @flaticon.com</p>
                            <RemoveFieldButton state={state} setState={setState} statePath={statePath}/>
                        </>
                }
            </div>
            {(Object.keys(errorState).includes(""+statePath)) && 
                <div className='validation-error'>{errorState[statePath]}</div>
            }
            <div className="subfields-container">
                {subFields &&
                    <GenerateSubFields
                        state={state} 
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        labelnum={labelnum}
                        statePath={statePath}
                        noControls={noControls}
                        disableinputs={disableinputs}
                        subFields={false}
                    />
                }
            </div>
            {/* {subFields && <div className="addsubfield">
                <button 
                    className={useToggleAddSubfieldsStore.getState().enabled ?
                        "addsubfield-button glow"
                        : "addsubfield-button"
                    }
                    role="button"
                    onClick={() => {
                        useToggleAddSubfieldsStore.getState().toggle();
                        useToggleAddSubfieldsStore.getState().setOrder(listObj.order);
                    }}
                >
                    <img src={SubPlusiconURL} className="addsubfield-icon"></img>
                </button>
            </div>} */}
        </div>
    )
}

export default GenerateTextArea;