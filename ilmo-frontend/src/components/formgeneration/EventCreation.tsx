import "src/styles/formcreation/eventcreation.css"
import EventCreationFields from "./EventCreationFields";
import { tapahtuma } from "src/types/event-types";

interface Eventcreationprops {
    state: tapahtuma,
    setCreationState: React.Dispatch<React.SetStateAction<tapahtuma>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
}

/*
    Component shown on the main page when admin user clicks 'create form' button

    Every single field here also represents a field in EventView.tsx
    If EventCreation fields are changed, remember to also change the fields here

    This component needs to be squished so that FormCreation directly uses EventCreationFields
      This component serves no actual purpose, wrappers can be brought to the component above,
      this adds file complexity for minimal benefit in code clarity 
*/
const EventCreation: React.FC<Eventcreationprops> = ({state, setCreationState, errorState, setErrorState}) => {

    return(
        <div>
            <header className="form-header">Lisää tapahtuma (vaihe 1/2)</header>
            <div className="form-construction-container">
                <EventCreationFields 
                    state={state}
                    setState={setCreationState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    editToggle={true}
                    disableToggle={false}
                />
            </div>
        </div>
    )
}

export default EventCreation;