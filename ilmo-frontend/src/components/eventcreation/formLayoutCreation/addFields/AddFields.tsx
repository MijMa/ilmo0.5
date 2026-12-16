import "src/styles/components/smallUI/formradio.css"
import { Ilmoittautumislomake } from "src/types/form-types";
import AddFieldButton from "./AddFieldButton";
import { useToggleAddSubfieldsStore } from "src/utils/stores/ToggleAddSubfields";

interface addfieldsprops {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
}

//Funktio joka lisää formstateen objekteja 
// jotka FormConstruction renderöi edelleen muokattaviksi kentiksi
const AddFields: React.FC<addfieldsprops> = ({state, setState}) => {
    
    let fieldNameNum: undefined | number = undefined;
    const subField = useToggleAddSubfieldsStore((s) => s.enabled);
    const subFieldOrder = useToggleAddSubfieldsStore((s) => s.fieldorder);

    const addField = (subfield: boolean, fieldType: string, label: string | string[]) => {
        const lastKey = subField ? 
                            state.fields[subFieldOrder!].subFields.length :
                            state.fields.length; //Starting at length means the placement is always 1 ahead of order
        const lastEntryNum = lastKey !== undefined || NaN || null ? +lastKey : 0; //Fields start from 0
        fieldNameNum = lastEntryNum;

        const fieldobj: Ilmoittautumislomake["fields"][0] = {
            order: fieldNameNum,
            label: label,
            type: fieldType,
            groupNumber: null,
            groupedTo: [],
            validators: [],
            subFields: [],
        };
        
        const tempfields = [...state.fields];
        if (subfield) { //Check & guarding against empty subFieldOrder
            subFieldOrder && tempfields[subFieldOrder].subFields.push({...fieldobj, opens: false});
        } else tempfields.push(fieldobj); //Normal field
        setState({...state, fields: tempfields});
    }

    return(
        <>
            <div className="form-input-container">
                <label className="form-label">Input element</label>
                {/*why does adding a container break input width? TODO learn whatever this meant*/}
                <div className="fieldsadd-container">
                    <input type="text" className="form-input"/>
                    <p className="nappi-ikonicredit">icon credit: klivir art @flaticon.com</p>
                    <AddFieldButton onClick={() => 
                        addField(subField, "input", "Syötekentän otsikkoteksti")
                        }/>
                </div>
            </div>

            <div className="form-input-container">
                <label className="form-label">Textarea element</label>
                <div className="fieldsadd-container">
                    <textarea className="form-textarea"/>

                    <p className="nappi-ikonicredit">icon credit: klivir art @flaticon.com</p>
                    <AddFieldButton onClick={() => 
                        addField(subField, "textarea", "Ison syötekentän otsikkoteksti")
                        }/>
                </div>
            </div>

            {/* The checkbox does not have a title so they can be chained into multiple choise constructs */}
            <div className="form-input-container">
                <div className="fieldsadd-container">
                    <label className="form-label">Checkbox element</label>
                    <input type="checkbox" name="checboxhere"
                        className="form-input-checkbox form-checkbox-white checkbox-size-big clear-checkbox"/>
                    <p className="nappi-ikonicredit">icon credit: klivir art @flaticon.com</p>
                    <AddFieldButton onClick={() => 
                        addField(subField, "checkbox", "Valintaruudun teksti")
                        }/>
                </div>
            </div>

            <div className="fieldsadd-container">
                <header className="form-header">Otsikkoelementti</header>
                <p className="nappi-ikonicredit">icon credit: klivir art @flaticon.com</p>
                <AddFieldButton onClick={() => 
                    addField(subField, "header", "Irtonaisen otsikon teksti")
                   }/>
            </div>

            <div className="fieldsadd-container">
                <div className={"form-text-div"}>Pikkuteksti-elementti</div>
                <p className="nappi-ikonicredit">icon credit: klivir art @flaticon.com</p>
                <AddFieldButton onClick={() => 
                    addField(subField, "div", "Irtonaisen tekstielementin teksti")
                    }/>
            </div>

            <div className="fieldsadd-container">
                <ul className="radio-list">
                <label className="form-label">Valinta -elementti</label>
                <li>
                        <input
                            name="Addfields-radio"
                            id="Addfields-radio1"
                            type={"radio"}
                            className={""}
                        />
                        <label className="form-label" htmlFor="Addfields-radio1">{"Valinta1"}</label>
                    </li>
                    <li>
                        <input
                            name="Addfields-radio"
                            id="Addfields-radio2"
                            type={"radio"}
                            className={""}
                        />
                        <label className="form-label" htmlFor="Addfields-radio2">{"Valinta2"}</label>
                    </li>
                    <li>
                        <input
                            name="Addfields-radio"
                            id="Addfields-radio3"
                            type={"radio"}
                            className={""}
                        />
                        <label className="form-label" htmlFor="Addfields-radio3">{"Valinta3"}</label>
                    </li>
                </ul>
                <p className="nappi-ikonicredit">icon credit: klivir art @flaticon.com</p>
                <AddFieldButton onClick={() => 
                    addField(
                        subField,
                        "radio",
                        ["", "", "", ""],                        
                    )}
                />
            </div>
        </>
    )
}

export default AddFields;