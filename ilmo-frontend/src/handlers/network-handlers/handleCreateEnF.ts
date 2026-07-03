import axios from "axios";
import { tapahtuma } from "src/types/event-types";
import { ilmoittautumislomake } from "src/types/form-types";
import Session from "supertokens-auth-react/recipe/session";


type cEResult = Promise<{
    success?: boolean;
    data?: {forms: ilmoittautumislomake[], event: tapahtuma};
    error?: any
}>;

const backendURI = import.meta.env.VITE_BACKEND_URL;

const handleCreateEnF = async (eventState: tapahtuma, formState: ilmoittautumislomake): cEResult => {
    
    const userId = await Session.getUserId();
    //deep copy of eventstate and formstate for modification
    const tempEventState = window.structuredClone(eventState) as tapahtuma;
    const tempFormState = window.structuredClone(formState) as ilmoittautumislomake;

    try {
        if (userId) {
            //I don't think this is actually secure at all TODO, check on backend
            //Why is this if check even here?
            tempEventState.owner = userId;
        } else throw new Error("user has no ID/token");

        const response = await axios.post(
            backendURI + "/event/create", {event: tempEventState, form: tempFormState},
                {
                    timeout: 800,
                    headers: { 
                        'Content-Type': 'application/json', 
                    }
                }
            );
        console.log("Event&Form creation successful:", response.data);
        return { success: true, data: response.data };
    } catch (error) {
        console.error("Event and form submission failed", error);
        return { success: false, error };
    }
};

export { handleCreateEnF };