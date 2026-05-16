import axios from "axios"


const backendURI = import.meta.env.VITE_BACKEND_URL;

export const handleFetchParticipantCount = async (formId: string, signal?: AbortSignal) : Promise<(number | null)[]> => {

    try {
        const response = await axios.get(backendURI + "/form/" + formId + "/participants/count", {
            timeout: 500,
            signal,
            headers: { 'Content-Type': 'application/json' }
        })
        console.log("Successfully fetched participant count:", response.data);
        return response.data;
    } catch (err) {
        console.error("Failed to fetch participant count: ", err);
        return [null, null];
    }
}