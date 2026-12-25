import axios from "axios";
import { Tapahtuma } from "src/types/event-types";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

//Fetches events and forms that belong to the current user
const handleFetchAllEvents = async (): Promise<Tapahtuma[] | null> => {
    try {
        const response = await axios.get(backendURI + '/event/users-events');
        console.log("User's events and forms fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("Fetching current user's events and forms failed",  error);
        return null
    }
}

export { handleFetchAllEvents }