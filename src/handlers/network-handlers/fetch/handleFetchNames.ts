import axios from "axios";

type fPResult = Promise<{ name: string }[] | null>;

const backendURI = import.meta.env.VITE_BACKEND_URL;

//Returns the users who have signed up into an event, the names are ordered in order of fastest signup
const handleFetchNames = async (formId: string, signal?: AbortSignal): fPResult => {
    try {
        const response = await axios.get(
            backendURI + "/form/" + formId + '/participants/names', {
                timeout: 500,
                signal,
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