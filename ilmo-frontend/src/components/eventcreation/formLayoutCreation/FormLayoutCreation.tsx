import "src/styles/components/formcreation/eventcreation.css"
import FormConstruction from "src/components/eventcreation/formLayoutCreation/editFields/FormConstruction";
import AddFields from "./addFields/AddFields";
import { Ilmoittautumislomake } from "src/types/form-types";

interface LayoutCreationprops {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>}

const FormLayoutCreation: React.FC<LayoutCreationprops> = ({state, setState, errorState, setErrorState}) => {
    return(
        <div>
            <div className="form-construction-container form-construction-paddings">
                <div className="formconstruction-1">
                    <AddFields 
                        state={state}
                        setState={setState}
                    />
                </div>
                <div className="formconstruction-2 formconstruction-framed">
                    <FormConstruction
                        state={state}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                    />
                </div>
            </div>
        </div>
    )
}

export default FormLayoutCreation