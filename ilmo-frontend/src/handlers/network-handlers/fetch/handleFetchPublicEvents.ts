import axios from "axios";
import { PublicEventLists } from "src/types/amalgamations";
import { config } from "src/envconfig";

const backend_URL = config.VITE_BACKEND_URL;

//Fetches the public front page lists: sign-up open now, and opening soon
const handleFetchPublicEvents = async (): Promise<PublicEventLists | null> => {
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
