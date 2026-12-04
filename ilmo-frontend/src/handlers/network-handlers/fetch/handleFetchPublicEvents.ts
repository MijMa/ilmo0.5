import axios from "axios";
import { eventAmalgam } from "src/types/amalgamations";

const backend_URL = import.meta.env.VITE_BACKEND_URL;

//Fetches the categorized lists of all public events for the public front page
//NOTE: the backend endpoint does not exist yet
const handleFetchPublicEvents = async (): Promise<eventAmalgam | null> => {
    try {
        const response = await axios.get(backend_URL + `/event/public-events`, {
            timeout: 800,
            headers: { 'Content-Type': 'application/json' }
        });
        console.log("Public event lists fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("Fetching public event lists failed", error);
        return null;
    }
};

export { handleFetchPublicEvents }
