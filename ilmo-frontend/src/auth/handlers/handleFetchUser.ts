import axios from "axios";
import { doesSessionExist } from "supertokens-auth-react/recipe/session";

const backendURI = import.meta.env.VITE_BACKEND_URL;

export const handleFetchUser = async () => {
    const res = await axios.get(backendURI + "/user-info", {
      withCredentials: true,
    });
    return res.data.email;
}