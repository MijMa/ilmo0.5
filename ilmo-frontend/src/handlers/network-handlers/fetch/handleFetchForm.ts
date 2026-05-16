import axios from "axios";
import { ilmoittautumislomake } from "src/types/form-types";

const backendURI = import.meta.env.VITE_BACKEND_URL;

//Fetching form for signup & admin
const handleFetchForm = async (formId: string, signal?: AbortSignal): Promise<ilmoittautumislomake | null> => {
    try {
        const response = await axios.get(backendURI + '/ilmoittautuminen/form/' + formId,
            {
                timeout: 500,
                signal,
                headers: {"content-type": "application/json"}
            },
        );
            if (response.status !== 200 || typeof response.data !== "object") {
                throw new Error("Unexpected response format");
            }
        console.log("Fetched form for signup:", response.data);
        return response.data;
    } catch (error) {
        console.error("Failed fetching form for signup", error);
        return null;
    }
};

export { handleFetchForm }