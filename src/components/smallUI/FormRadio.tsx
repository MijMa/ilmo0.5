import "src/styles/smallUI/admininput.css"
import "src/styles/smallUI/formradio.css"
import 'src/styles/smallUI/formbutton.css'
import plusIconURL from "assets/images/plus.png";

import RemoveRadioOption from "../eventcreation/RemoveRadioOption";
import addRadioButton from "../eventcreation/AddRadioButton";
import { ilmoittautumislomake } from "src/types/form-types";
import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";
import { formValidate } from "src/tests&data/validation/validators";

interface inputproptypes {
    order: number,
    className: string,
    label: string[],
    statePath: string,
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    disabled?: boolean,
    noControls?: boolean,
    validators?: string[]
};

//Radio button to be used in CreateEditableFields 
const FormRadio: React.FC<inputproptypes> = ({
    order,
    className,
    label,
    statePath,
    state,
    setState,
    errorState,
    setErrorState,
    disabled,
    noControls,
    validators
}) => {

    const valuekeys = Object.keys(label);

    return(
        <div className="form-radio-div">
            <ul className="radio-list">
            {/*slice the group label out and leave radio option labels*/}
            {label.slice(1).map((_, index) => {
                const indexSublabel = index +1;
                return(
                    <>
                        <li key={index}>
                            <input
                                name={"" + order} //Huom, sama kaikille ryhmässä, ryhmittää labelit
                                id={order.toString()} //Tämä linkitystä varten, eri per radio button (for-määrre)
                                type={"radio"}
                                value={label[indexSublabel]}
                                disabled
                            />
                            <input
                                name={"" + order}
                                type={"input"}
                                className={className}
                                placeholder={" valinnan " + index + " teksti"}
                                value={label[indexSublabel]}
                                onChange={(e) => {
                                    handleChangeState( statePath, e, setState, indexSublabel.toString() )
                                    formValidate(
                                        e.target.value,
                                        ["formRequired"],
                                        statePath + indexSublabel.toString(),
                                        setErrorState
                                    )
                                }}
                                disabled={disabled}
                            />
                            {noControls ? <></> :
                                <RemoveRadioOption
                                    order={order}
                                    index={valuekeys[indexSublabel]}
                                    state={state}
                                    setState={setState}/>
                            }
                        </li>
                        {(Object.keys(errorState).includes(""+statePath)) && 
                            <div className='validation-error' key={index}>{errorState[statePath]}</div>
                        }
                    </>
                    )
                })}
                {noControls ? <></> :
                    <button
                        className={"fieldbutton"}
                        role="button"
                        onClick={() => addRadioButton({state, setState, order})}
                    >
                        <img src={plusIconURL} className="fieldicon"></img>
                    </button>
                }
            </ul>
        </div>
    );
}

export default FormRadio;