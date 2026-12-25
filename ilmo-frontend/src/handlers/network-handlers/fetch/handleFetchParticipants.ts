import axios from "axios";
import { Osallistuja } from "src/types/participant-types";
import { config } from "src/envconfig";

// type fPResult = Promise<{success: boolean, data?: any }>;

const backendURI = config.VITE_BACKEND_URL;

//By form Id, Get full participant data of all associated participants
//Returns null since advanced return types are still too far off my understanding
// unused
const handleFetchParticipants = async (formId: string): Promise<Osallistuja[] | null> => {
    try {
        const response = await axios.get(
            backendURI + "/form/" + formId + '/participants/data', {
                timeout: 500 ,
                headers: { 'Content-Type': 'application/json' }
            }
        );
        console.log("Successfully fetched form participant info:", response.data);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch form participant info", error);
        return null;
    }
};

export { handleFetchParticipants };