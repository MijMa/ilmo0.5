import axios from "axios"

//TODO DELETE?
const handleResetDatabase = async () => {

    try {
        const response = await axios.post(import.meta.env.VITE_BACKEND_URL + "/meta/wipe-db", {}, {timeout: 999});
        console.log("Database successfully wiped: ", response);
    } catch(error) {
        console.log("Wiping database failed: ", error);
    }
    return
};

export { handleResetDatabase };