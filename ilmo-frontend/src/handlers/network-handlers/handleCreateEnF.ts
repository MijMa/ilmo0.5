import axios from "axios";
import { Tapahtuma } from "src/types/event-types";
import { Ilmoittautumislomake } from "src/types/form-types";

type cEResult = Promise<{
    success?: boolean;
    data?: {forms: Ilmoittautumislomake[], event: Tapahtuma};
    error?: any
}>;

const backendURI = import.meta.env.VITE_BACKEND_URL;

const handleCreateEnF = async (eventState: Tapahtuma, formState: Ilmoittautumislomake): cEResult => {
    
    //deep copy of eventstate and formstate for modification
    const tempEventState = window.structuredClone(eventState) as Tapahtuma;
    const tempFormState = window.structuredClone(formState) as Ilmoittautumislomake;

    try {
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