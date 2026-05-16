import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import "src/styles/smallUI/admininput.css"
import DragFieldButton from "../../DragFieldButton";
import { ilmoittautumislomake } from "src/types/form-types";
import GenerateSubFields from "../GenerateSubFields";
import minusIconDisabled from "assets/images/minusBlack.png";


type GenerateNameMailProps = {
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
    subField?: boolean,
};

const GenerateNameMail: React.FC<GenerateNameMailProps> = ({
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
    subField,
}) => {
    return(
        <div className="form-input-container">
            <label className="form-label">{"Sähköpostin kysymiskentän otsikko " + labelnum}*</label>
            <div className="createfields-container">
                {noControls ? <></> :
                    <DragFieldButton
                        fieldIndex={labelnum}
                        className="dragbutton nograb"
                        setZindex={setZindex ?? {}}
                        setPointerEvents={setPointerEvents}
                        setDraggedIndex={setDraggedIndex}
                        handleBlur={handleBlur}
                        disabled={true}
                    />
                }
                <input
                    name={String(listObj.order)}
                    type={listObj.type}
                    className={disableinputs ? "admin-input-readmode" : "admin-input"}
                    value={listObj.label}
                    onChange={(e) => handleChangeState( statePath, e, setState )}
                    disabled={true}
                />
                {noControls ? <></> :
                    <button 
                        className={"fieldbutton nopointer"}
                        role="button"
                    >
                        <img src={minusIconDisabled} className="fieldicon"></img>
                    </button>
            }
            </div>
            <div className="subfields-container">
                {subField &&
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
        </div>
    )
}

export default GenerateNameMail;