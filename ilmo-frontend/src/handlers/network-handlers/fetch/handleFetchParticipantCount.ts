import axios from "axios"
import { ParticipantCounts } from "src/types/participant-types";
import { config } from "src/envconfig";


const backendURI = config.VITE_BACKEND_URL;

//Returns null when the counts can't be fetched
export const handleFetchParticipantCount = async (
    formId: string,
    signal?: AbortSignal
): Promise<ParticipantCounts | null> => {

    try {
        const response = await axios.get(backendURI + "/form/" + formId + "/participants/count", {
            timeout: 500,
            signal,
            headers: { 'Content-Type': 'application/json' }
        })
        console.log("Successfully fetched participant count:", response.data);
        return response.data;
    } catch (err) {
        // A cancelled request isn't a failure: the page just stopped waiting for it & strictmode cleanup
        if (!axios.isCancel(err)) console.error("Failed to fetch participant count: ", err);
        return null;
    }
}
