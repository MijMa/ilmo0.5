import axios from "axios";
import { tapahtuma } from "src/types/event-types";

const backendURL = import.meta.env.VITE_BACKEND_URL;

//Updates existing event, strips forms, createdAt and updatedAt from the data
const handleEditEvent = async (eventState: tapahtuma) => {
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