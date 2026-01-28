
import { ilmoittautumislomake } from "src/types/form-types";
import DragFieldButton from "../../DragFieldButton";
import RemoveFieldButton from "../../RemoveFieldButton";
import FormRadio from "src/components/smallUI/FormRadio";
import GenerateSubFields from "../GenerateSubFields";
import { handleChangeStateLabel } from "src/handlers/formHandlers/2.2handleChangeStateLabel";
import SubPlusiconURL from "assets/images/SubPlusiconSquish.svg";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";
import { RequiredButton } from "../../RequiredButton";
import { formValidate } from "src/tests&data/validation/validators";

type GenerateRadioProps = {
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


const GenerateRadio: React.FC<GenerateRadioProps> = ({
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

    const enabled = useToggleAddSubfieldsStore(state => state.enabled);
    const toggledOrder = useToggleAddSubfieldsStore(state => state.fieldorder);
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
                        disableinputs={disableinputs}
                    />
                }
            </label>
            <input
                name={String(listObj.order)}
                type={"input"}
                className={disableinputs ? "form-label-input" : "form-label-input-readmode"}
                value={listObj.label}
                onChange={(e) => {
                    handleChangeStateLabel( statePath, e, setState)
                    validatorBool && 
                    formValidate(
                        e.target.value,
                        listObj.validators,
                        statePath,
                        setErrorState
                    )
                }}
                disabled={disableinputs}
            />
            <div className="createfields-container">
                {noControls ? <></> :
                    <DragFieldButton 
                        className="radio-dragbutton dragbutton"
                        fieldIndex={labelnum}
                        setZindex={setZindex}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                    />
                }
                <FormRadio
                    state={state}
                    setState={setState}
                    order={listObj.order}
                    statePath={statePath}
                    className={disableinputs ? "form-radio-readmode" : "form-input-radio"}
                    value={Array.isArray(listObj.value) ? listObj.value : [listObj.value]} 
                    noControls={noControls}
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
            {(subFields && !noControls) && <div className="addsubfield">
                <button 
                    className={(enabled && (toggledOrder === listObj.order)) ?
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
            </div>}
        </div>
    )
}

export default GenerateRadio;