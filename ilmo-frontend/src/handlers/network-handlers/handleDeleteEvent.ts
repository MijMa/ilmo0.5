import axios from "axios";
import { config } from "src/envconfig";

type DeleteEventResult = Promise<{
    success: boolean;
    deletedID?: string;
    error?: any
}>;

const backendURI = config.VITE_BACKEND_URL;

const handleDeleteEvent = async (eventID: string): DeleteEventResult => {
    
    try {
        const response = await axios.delete(
            backendURI + "/event/delete/" + eventID,
            {
                timeout: 800,
                headers: { 
                    'Content-Type': 'application/json', 
                }
            }
        );
        console.log("Event&Form deletion successful:", response.data);
        return { success: true, deletedID: response.data };

    } catch (error) {
        console.error("Event and form deletion failed", error);
        return { success: false, error };
    }
};
export { handleDeleteEvent };