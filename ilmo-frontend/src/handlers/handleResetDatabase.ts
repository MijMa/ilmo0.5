import axios from "axios"
import { config } from "src/envconfig";

//TODO DELETE?
const handleResetDatabase = async () => {

    try {
        const response = await axios.post(config.VITE_BACKEND_URL + "/meta/wipe-db", {}, {timeout: 999});
        console.log("Database successfully wiped: ", response);
    } catch(error) {
        console.log("Wiping database failed: ", error);
    }
    return
};

export { handleResetDatabase };