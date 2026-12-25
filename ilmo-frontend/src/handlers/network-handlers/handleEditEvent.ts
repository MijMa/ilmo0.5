import axios from "axios";
import { Tapahtuma } from "src/types/event-types";
import { config } from "src/envconfig";

const backendURL = config.VITE_BACKEND_URL;

//Updates existing event, strips forms, createdAt and updatedAt from the data
const handleEditEvent = async (eventState: Tapahtuma) => {
    try {
        const response = await axios.put(backendURL + "/event/update", 
            {...eventState},
            {
                timeout: 800 ,
                headers: { 
                    'Content-Type': 'application/json', 
                }
            }
        );
        console.log("Event changes succesful:", response.data);
        return {success: true, data: response.data}
    } catch (error) {
        console.error("Event changes failed",  error);
        return {success: false}
    }
};

export { handleEditEvent };