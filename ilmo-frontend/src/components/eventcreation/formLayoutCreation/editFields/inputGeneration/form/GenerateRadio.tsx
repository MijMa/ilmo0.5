
import { Ilmoittautumislomake } from "src/types/form-types";
import DragFieldButton from "../../DragFieldButton";
import RemoveFieldButton from "../../RemoveFieldButton";
import FormRadio from "src/components/eventcreation/formLayoutCreation/editFields/inputGeneration/form/FormRadio";
import GenerateSubFields from "../GenerateSubFields";
import SubPlusiconURL from "assets/images/SubPlusiconSquish.svg";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";
import { RequiredButton } from "../../RequiredButton";
import { formValidatorMap } from "src/tests&data/validation/formValidatorMap";
import { OpensButton } from "../../OpensButton";
import { ControlGroupButton } from "../../ControlGroupButton";
import { handleChangeForm } from "src/handlers/formHandlers/2handleChangeForm";

type GenerateRadioProps = {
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
    validators?: string[]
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
    validators
}) => {

    const enabled = useToggleAddSubfieldsStore(state => state.enabled);
    const toggledOrder = useToggleAddSubfieldsStore(state => state.fieldorder);

    return(
        <div className="form-input-container">
            <div className="form-label-container">
                <label className="form-label">{"Monivalintalementin otsikkoteksti " + labelnum}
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
                <OpensButton
                    path={statePath + ".opens"}
                    opensVal={listObj.opens}
                    setState={setState}
                    disableInputs={disableinputs}
                />}
            </div>
            <input
                name={String(listObj.order)}
                type={"input"}
                className={disableinputs ? "form-label-input" : "form-label-input-readmode"}
                value={listObj.label[0]} // First label of the group sets main label
                onChange={(e) => {
                    handleChangeForm( statePath, e, setState, "0" )
                    formValidatorMap(
                        e.target.value,
                        ["formRequired"],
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
                    errorState={errorState}
                    setErrorState={setErrorState}
                    order={listObj.order}
                    statePath={statePath}
                    className={disableinputs ? "form-radio-readmode" : "form-input-radio"}
                    //Labelin(value) täytyy olla lista
                    label={Array.isArray(listObj.label) ? listObj.label : [listObj.label]} 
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
            {(subFields && !noControls) && 
            <div className="addsubfield">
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