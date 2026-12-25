import axios from "axios";
import { eventAmalgam } from "src/types/amalgamations";
import { config } from "src/envconfig";

const backend_URL = config.VITE_BACKEND_URL;

//fetches the three categorized lists of recent events for the home page of the user
const handleFetchEventLists = async (): Promise<eventAmalgam | null> => {
    try {
        const response = await axios.get(backend_URL + `/event/events`, {
            timeout: 800,
            headers: { 'Content-Type': 'application/json' }
        });
        console.log("User's event lists fetched:", response.data);
        return response.data; // Fetches data without handling state
    } catch (error) {
        console.error("Fetching user's event lists failed", error);
        return null; // Ensuring correct fallback structure
    }
};

export { handleFetchEventLists }