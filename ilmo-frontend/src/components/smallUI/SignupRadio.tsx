
import "src/styles/smallUI/forminput.css"
import handleChangeSignupRadio from "src/handlers/formHandlers/handleChangeSignupRadio";
import { osallistuja } from "src/types/participant-types";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

interface SignupRadioProps {
    order: number,
    value: string | string[], //Formstatesta
    state: osallistuja,
    setState: React.Dispatch<React.SetStateAction<osallistuja>>,
    statePath: string,
    disabled?: boolean;
};

//Radio button to be used in CreateViewParticipant
//Huom; valinta-vaihtoehdot tulevat value parametrista joka useimmiten juonnetaan formstatesta,
// state ja setstate taas edustavat tallennettavaa dataa(participantstate)
const SignupRadio: React.FC<SignupRadioProps> = ({
    order,
    value, //Formstatesta
    state,
    setState,
    statePath,
    disabled = false
}) => {
    return(
        <div className="form-radio-div">
            <ul className="radio-list">
            {(Array.isArray(value)) ? value.map((kentta, index) => {
                return(
                    <li key={index}>
                        <input
                            name={"" + order} //Huom, sama kaikille ryhmässä, ryhmittää labelit
                            id={index.toString()} //Tämä linkitystä varten, eri per radio button (for-määrre)
                            checked={
                                value[index] === (getValueByStatePath(state, statePath) ?? "")
                            }
                            type={"radio"}
                            value={value[index]}
                            onChange={(e) => handleChangeSignupRadio({ 
                                e,
                                state,
                                setState,
                                //radioIndex: "" + index,
                                statePath: statePath
                            })}
                            disabled={disabled}
                        />
                        <label className="form-label" htmlFor={index.toString()}>{value[index]}</label>
                    </li>
                    )
                })
            : <>Error when rendering radio buttons</>
            }
            </ul>
        </div>
    );
}

export default SignupRadio;