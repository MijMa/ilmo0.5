import axios from "axios";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

export const handleFetchUser = async () => {
    const res = await axios.get(backendURI + "/user-info", {
      withCredentials: true,
    });
    return res.data.email;
}