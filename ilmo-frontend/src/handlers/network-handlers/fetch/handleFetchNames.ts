import axios from "axios";
import { osallistuja } from "src/types/participant-types";

// type fPResult = Promise<{success: boolean, data?: any }>;

const backendURI = import.meta.env.VITE_BACKEND_URL;

//Return null since advanced return types are still too far off my understanding
const handleFetchNames = async (formId: string): Promise<osallistuja[] | null> => {
    try {
        const response = await axios.get(
            backendURI + "/form/" + formId + '/participants/names', {
                timeout: 500 ,
                headers: { 'Content-Type': 'application/json' }
            }
        );
        console.log("Successfully fetched participant names:", response.data);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch participant names", error);
        return null;
    }
};

export { handleFetchNames };