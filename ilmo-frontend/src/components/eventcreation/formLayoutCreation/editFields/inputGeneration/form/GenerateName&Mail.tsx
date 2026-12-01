import { handleChangeForm } from "src/handlers/formHandlers/2handleChangeForm";
import "src/styles/components/smallUI/admininput.css"
import DragFieldButton from "../../DragFieldButton";
import { Ilmoittautumislomake } from "src/types/form-types";
import GenerateSubFields from "../GenerateSubFields";
import minusIconDisabled from "assets/images/minusBlack.png";


type GenerateNameMailProps = {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    listObj:  | Ilmoittautumislomake["fields"][0] | Ilmoittautumislomake["fields"][0]["subFields"][0],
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
                    onChange={(e) => handleChangeForm( statePath, e, setState )}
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