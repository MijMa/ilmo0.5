import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import { handleChangeRequired } from "src/handlers/formHandlers/handleChangeRequired";
import { ilmoittautumislomake } from "src/types/form-types";
import AddRequiredButton from "../../AddRequiredButton";
import RemoveRequiredButton from "../../removeRequiredButton";
import RemoveFieldButton from "../../RemoveFieldButton";
import DragFieldButton from "../../DragFieldButton";
import GenerateSubFields from "../GenerateSubFields";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";
import SubPlusiconURL from "assets/images/SubPlusiconSquish.svg";
import { RequiredButton } from "../../RequiredButton";
import { formValidate } from "src/tests&data/validation/validators";


type GenerateTextAreaProps = {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    listObj: ilmoittautumislomake["fields"][0],
    labelnum: number,
    statePath: string,
    noControls?: boolean,
    disableinputs?: boolean,
    setZindex?: React.Dispatch<React.SetStateAction<number>>;
    setPointerEvents?: React.Dispatch<React.SetStateAction<React.CSSProperties["pointerEvents"]>>,
    setDraggedIndex?: React.Dispatch<React.SetStateAction<number | undefined>>,
    handleBlur?: (event: FocusEvent) => void,
    subFields?: boolean,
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
}) => {

    const validatorBool = listObj.validators.length > 0; //Prolly dont need this

    return(
        <div className="form-input-container">
            <label className="form-label">{listObj.label + " " + labelnum}
                {!noControls && 
                    <RequiredButton 
                        statePath={statePath}
                        listObj={listObj}
                        state={state}
                        setState={setState}
                    />
                }
            </label>                           
            <div className="createfields-container">
                {noControls ? <></> :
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
                    value={listObj.value}
                    onChange={(e) => {
                        handleChangeState(statePath, e, setState )
                        validatorBool && 
                        formValidate(
                            e.target.value,
                            listObj.validators,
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