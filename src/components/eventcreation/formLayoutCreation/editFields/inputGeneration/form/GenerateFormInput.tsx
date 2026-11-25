
import { handleChangeForm } from "src/handlers/formHandlers/2handleChangeForm";
import RemoveFieldButton from "../../RemoveFieldButton";
import "src/styles/components/smallUI/admininput.css"
import DragFieldButton from "../../DragFieldButton";
import { Ilmoittautumislomake } from "src/types/form-types";
import GenerateSubFields from "../GenerateSubFields";
import SubPlusiconURL from "assets/images/SubPlusiconSquish.svg";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";
import { formValidatorMap } from "src/tests&data/validation/formValidatorMap";
import { RequiredButton } from "../../RequiredButton";
import { OpensButton } from "../../OpensButton";
import { ControlGroupButton } from "../../ControlGroupButton";

type GenerateFormInputProps = {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    //Here we construct the type so that subfields is optional.
    //This is essentially a hack, as a wider state obj property structure would cover both objects
    //refer to form-types for a clearer picture
    listObj: | Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
    labelnum: number,
    statePath: string,
    noControls?: boolean,
    disableinputs?: boolean,
    setZindex?: React.Dispatch<React.SetStateAction<number>>;
    setPointerEvents?: React.Dispatch<React.SetStateAction<React.CSSProperties["pointerEvents"]>>,
    setDraggedIndex?: React.Dispatch<React.SetStateAction<number | undefined>>,
    handleBlur?: (event: FocusEvent) => void,
    subFields?: boolean, //If this component has subfields, render certain parts; if not, don't
    validators?: string[], //validator for the CreateEditableFields title input, not for participant input
};


const GenerateFormInput: React.FC<GenerateFormInputProps> = ({
    state, 
    setState,
    errorState,
    setErrorState,
    listObj,
    labelnum,
    statePath,
    noControls, //If true, things like drag, delete, addsubfield buttons disappear
    disableinputs,
    subFields,
    validators,
    setZindex = () => {},
    setPointerEvents = () => {},
    setDraggedIndex = () => {},
    handleBlur = () => {},
}) => {

    const enabled = useToggleAddSubfieldsStore(state => state.enabled);
    const toggledOrder = useToggleAddSubfieldsStore(state => state.fieldorder);

    return(
        <div className="form-input-container" key={labelnum}>
            <div className="form-label-container">
                <label className="form-label">{"Syötekentän otsikkoteksti " + labelnum}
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
                    path={statePath + ".opens"} opensVal={listObj.opens} setState={setState} disableInputs={disableinputs}
                />}
            </div>
            <div className="createfields-container">
                {(noControls || !subFields) ? <></> :
                    <DragFieldButton
                        fieldIndex={labelnum}
                        className="dragbutton"
                        setZindex={setZindex ?? {}}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                    />
                }
                <input
                    name={String(listObj.order)}
                    type={listObj.type}
                    className={disableinputs ? "admin-input-readmode" : "admin-input"}
                    value={listObj.label}
                    onChange={(e) => {
                        handleChangeForm(statePath, e, setState )
                        formValidatorMap( //Validoidaan että admin laittaa otsikot kenttiin
                            e.target.value,
                            ["formRequired"],
                            statePath,
                            setErrorState
                        )
                    }}
                    disabled={disableinputs}
                />
                {noControls ?
                    <></> : <>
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
                        if (toggledOrder !== listObj.order && enabled) { //if clicking new button while enabled
                            useToggleAddSubfieldsStore.getState().setOrder(listObj.order); //only set target
                        } else {
                            useToggleAddSubfieldsStore.getState().toggle();
                            useToggleAddSubfieldsStore.getState().setOrder(listObj.order);
                        }
                    }}
                >
                    <img src={SubPlusiconURL} className="addsubfield-icon"></img>
                </button>
            </div>}
        </div>
    )
}

export default GenerateFormInput;