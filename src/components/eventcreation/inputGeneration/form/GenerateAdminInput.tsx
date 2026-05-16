
import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import RemoveFieldButton from "../../RemoveFieldButton";
import "src/styles/smallUI/admininput.css"
import DragFieldButton from "../../DragFieldButton";
import { ilmoittautumislomake } from "src/types/form-types";
import GenerateSubFields from "../GenerateSubFields";
import SubPlusiconURL from "assets/images/SubPlusiconSquish.svg";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";
import { formValidate } from "src/tests&data/validation/validators";
import { RequiredButton } from "../../RequiredButton";


type GenerateFormInputProps = {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    listObj: Omit<ilmoittautumislomake["fields"][0], "subFields"> & Partial<Pick<ilmoittautumislomake["fields"][0], "subFields">>,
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


const GenerateAdminInput: React.FC<GenerateFormInputProps> = ({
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

    const enabled = useToggleAddSubfieldsStore(state => state.enabled);
    const toggledOrder = useToggleAddSubfieldsStore(state => state.fieldorder);

    return(
        <div className="form-input-container" key={labelnum}>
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
                        handleChangeState(statePath, e, setState )
                        formValidate( //Validoidaan että admin laittaa otsikot kenttiin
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

export default GenerateAdminInput;