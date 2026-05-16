import { ilmoittautumislomake } from "src/types/form-types";
import DragFieldButton from "../../DragFieldButton";
import RemoveFieldButton from "../../RemoveFieldButton";
import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import GenerateSubFields from "../GenerateSubFields";
import { formValidate } from "src/tests&data/validation/validators";

type GenerateHeaderProps = {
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
    subFields?: boolean,
    validators?: string[];
};


const GenerateHeader: React.FC<GenerateHeaderProps> = ({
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

    return (
        <div className="form-input-container">
            <label className="form-label">{"Irtonaisen otsikon teksti " + labelnum}</label>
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
                <input
                    name={String(listObj.order)}
                    type={listObj.type}
                    className={disableinputs ? "admin-input-readmode" : "admin-input-header"}
                    value={listObj.label}
                    onChange={(e) => {
                        handleChangeState( statePath, e, setState )
                        formValidate( //Validoidaan että admin laittaa otsikot kenttiin
                            e.target.value,
                            ["formRequired"],
                            statePath,
                            setErrorState
                        )
                    }}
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
            {
            //Can't have subfields under headers, as headers are not stored into participantstate
            /* {subFields && <div className="addsubfield">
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
            </div>} */
            }
        </div>
    )
}

export default GenerateHeader;