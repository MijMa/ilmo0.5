import axios from "axios";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

const handleDeleteAdmin = async (id: string): Promise<Record<string, any> | null> => {
    try {
        const response = await axios.delete(
            backendURI + '/delete-admin/' + id, {
                timeout: 500 ,
                headers: { 'Content-Type': 'application/json' }
            }
        );
        console.log("Successfully deleted admin", response.data);
        return response.data;
    } catch (error) {
        console.error("Failed to delete admin", error);
        return null;
    }
};

export { handleDeleteAdmin };