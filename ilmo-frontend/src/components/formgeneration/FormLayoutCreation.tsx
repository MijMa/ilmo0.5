import "src/styles/formcreation/eventcreation.css"
import FormConstruction from "src/components/formgeneration/FormConstruction";
import AddFields from "./AddFields";
import { ilmoittautumislomake } from "src/types/form-types";

interface LayoutCreationprops {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>}

const FormLayoutCreation: React.FC<LayoutCreationprops> = ({state, setState, errorState, setErrorState}) => {
    return(
        <div className="form-construction-container">
            <AddFields 
                state={state}
                setState={setState}
            />
            <div className="formconstruction-2"></div>
            <FormConstruction
                state={state}
                setState={setState}
                errorState={errorState}
                setErrorState={setErrorState}
            />
        </div>
    )
}

export default FormLayoutCreation