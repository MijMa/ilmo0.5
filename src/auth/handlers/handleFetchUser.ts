import axios from "axios";

const backendURI = import.meta.env.VITE_BACKEND_URL;

export const handleFetchUser = async () => {
    const res = await axios.get(backendURI + "/user-info", {
      withCredentials: true,
    });
    return res.data.email;
}