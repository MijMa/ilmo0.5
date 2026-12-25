import axios from "axios";
import { Tapahtuma } from "src/types/event-types";
import { Ilmoittautumislomake } from "src/types/form-types";
import Session from "supertokens-auth-react/recipe/session";
import { config } from "src/envconfig";


type cEResult = Promise<{
    success?: boolean;
    data?: {forms: Ilmoittautumislomake[], event: Tapahtuma};
    error?: any
}>;

const backendURI = config.VITE_BACKEND_URL;

const handleCreateEnF = async (eventState: Tapahtuma, formState: Ilmoittautumislomake): cEResult => {
    
    const userId = await Session.getUserId();
    //deep copy of eventstate and formstate for modification
    const tempEventState = window.structuredClone(eventState) as Tapahtuma;
    const tempFormState = window.structuredClone(formState) as Ilmoittautumislomake;

    try {
        if (userId) {
            //I don't think this is actually secure at all TODO, check on backend
            //Why is this if check even here?
            tempEventState.owner = userId;
        } else throw new Error("user has no ID/token");

        const response = await axios.post( //note event prefix in  all event URLs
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