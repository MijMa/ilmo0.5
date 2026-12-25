import axios from "axios";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

const handleFetchAdmins = async (): Promise<Record<string, any> | null> => {
    try {
        const response = await axios.get(
            backendURI + '/admins', {
                timeout: 500 ,
                headers: { 'Content-Type': 'application/json' }
            }
        );
        console.log("Successfully fetched admins' info:", response.data);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch admins' info", error);
        return null;
    }
};

export { handleFetchAdmins };