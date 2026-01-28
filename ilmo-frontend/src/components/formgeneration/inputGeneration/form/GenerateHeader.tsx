import { ilmoittautumislomake } from "src/types/form-types";
import DragFieldButton from "../../DragFieldButton";
import RemoveFieldButton from "../../RemoveFieldButton";
import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import GenerateSubFields from "../GenerateSubFields";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";
import SubPlusiconURL from "assets/images/SubPlusiconSquish.svg";


type GenerateHeaderProps = {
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
}) => {

    return (
        <div className="form-input-container">
            <label className="form-label">{listObj.label + " " + labelnum}</label>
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
                    className={disableinputs ? "form-input-readmode" : "form-input-header"}
                    value={listObj.value}
                    onChange={(e) => handleChangeState( statePath, e, setState )}
                    disabled={disableinputs}
                />
                {noControls ? <></> :
                        <>
                            <p className="nappi-ikonicredit">icon credit: Fathema Khanom @flaticon.com</p>
                            <RemoveFieldButton state={state} setState={setState} statePath={statePath}/>
                        </>
                }
            </div>
            <div className="subfields-container">
                {subFields &&
                    <GenerateSubFields
                        state={state} 
                        setState={setState}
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

export default GenerateHeader;