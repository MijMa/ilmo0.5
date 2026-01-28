import "src/styles/smallUI/forminput.css"
import 'src/styles/smallUI/formbutton.css'
import plusIconURL from "assets/images/plus.png";

import AddFieldButton from "../formgeneration/AddFieldButton";
import RemoveRadioOption from "../formgeneration/RemoveRadioOption";
import addRadioButton from "../formgeneration/AddRadioButton";
import { ilmoittautumislomake } from "src/types/form-types";
import { handleChangeState } from "src/handlers/formHandlers/2handleChangeState";

interface inputproptypes {
    order: number,
    className: string,
    value: string[],
    statePath: string,
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    disabled?: boolean,
    noControls?: boolean,
};

//Radio button to be used in CreateEditableFields 
const FormRadio: React.FC<inputproptypes> = ({
    order,
    className,
    value,
    statePath,
    state,
    setState,
    disabled,
    noControls
}) => {

    const valuekeys = Object.keys(value);

    return(
        <div className="form-radio-div">
            <ul className="radio-list">
            {value.map((kentta, index) => {
                return(
                    <li key={index}>
                        <input
                            name={"" + order} //Huom, sama kaikille ryhmässä, ryhmittää labelit
                            id={order.toString()} //Tämä linkitystä varten, eri per radio button (for-määrre)
                            type={"radio"}
                            value={value[index]}
                            disabled
                        />
                        <input
                            name={"" + order}
                            type={"input"}
                            className={className}
                            value={value[index]}
                            onChange={(e) => handleChangeState( statePath, e, setState, index.toString() )}
                            disabled={disabled}
                        />
                        {noControls ? <></> :
                            <RemoveRadioOption
                                order={order}
                                index={valuekeys[index]}
                                state={state}
                                setState={setState}/>
                        }
                    </li>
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