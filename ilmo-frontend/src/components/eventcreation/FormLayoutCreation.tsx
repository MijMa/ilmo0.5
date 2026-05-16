import "src/styles/formcreation/eventcreation.css"
import FormConstruction from "src/components/eventcreation/FormConstruction";
import AddFields from "./AddFields";
import { ilmoittautumislomake } from "src/types/form-types";

interface LayoutCreationprops {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>}

const FormLayoutCreation: React.FC<LayoutCreationprops> = ({state, setState, errorState, setErrorState}) => {
    return(
        <div>
            <header className="form-header">Lisää tapahtumakyselyn kentät (vaihe 2/2)</header>
            <div className="form-construction-container">
                <div className="formconstruction-1">
                    <AddFields 
                        state={state}
                        setState={setState}
                    />
                </div>
                <div className="formconstruction-2">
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