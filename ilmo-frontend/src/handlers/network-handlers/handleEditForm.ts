import axios from "axios";
import { Ilmoittautumislomake } from "src/types/form-types";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

//Updates existing event, strips participants and eventId from the data
const handleEditForm = async (formState: Ilmoittautumislomake) => {
    try {
        const response = await axios.put(backendURI + '/form/update', {
            ...formState,
        });
        console.log("Form changes succesful:", response.data);
        return { success: true, data: response.data };
    } catch (error) {
        console.error("form changes failed",  error);
        return { success: false, data: error };
    }
}

export { handleEditForm };