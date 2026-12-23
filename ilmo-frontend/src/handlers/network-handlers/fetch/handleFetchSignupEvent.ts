import axios from "axios";
import { Tapahtuma } from "src/types/event-types";

const backendURI = import.meta.env.VITE_BACKEND_URL;


//A handler for fetching an event without exposing metadata or data that should not be shown to the user
export const handleFetchSignupEvent = async (formid: string, signal?: AbortSignal): Promise<Tapahtuma | null> => {
    try {
        const response = await axios.get(
            backendURI + "/event/" + formid,
            {
                timeout: 10_000,
                signal,
                headers: {"content-type": "application/json"}
            },
        )
        console.log("Successfully fetched event data", response.data);
        return response.data;
    } catch (err) {
        axios.isCancel(err) ? console.warn("Request aborted") :
        console.error("Failed to fetch event data", err);
        return(null);
    }
}