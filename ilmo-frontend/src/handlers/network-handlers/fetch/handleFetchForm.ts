import axios from "axios";
import { Ilmoittautumislomake } from "src/types/form-types";
import { IlmoittautumisError } from "src/types/networkErrors/ilmoittautumisError";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

export type FetchFormResult = {
    form: Ilmoittautumislomake | null,
    error: IlmoittautumisError | null, //e.g. 403 with the reason when sign-up is closed
};

//Fetching form for signup. The backend refuses to send the form while sign-up is closed,
// so the reason it gives is passed on in error
const handleFetchForm = async (formId: string, signal?: AbortSignal): Promise<FetchFormResult> => {
    try {
        const response = await axios.get(backendURI + '/ilmoittautuminen/form/' + formId,
            {
                timeout: 500,
                signal,
                headers: {"content-type": "application/json"}
            },
        );
            if (response.status !== 200 || typeof response.data !== "object") {
                throw new Error("Unexpected response format");
            }
        console.log("Fetched form for signup:", response.data);
        return { form: response.data, error: null };
    } catch (error) {
        // A cancelled request isn't a failure: the page just stopped waiting for it & strictmode cleanup
        if (!axios.isCancel(error)) console.error("Failed fetching form for signup", error);
        if (axios.isAxiosError(error)) {
            return {
                form: null,
                error: {
                    status: error.response?.status ?? 0,
                    message: error.response?.data?.error ?? error.message, //backend's AppError text
                },
            };
        }
        return {
            form: null,
            error: { status: 0, message: error instanceof Error ? error.message : "Something went wrong" },
        };
    }
};

export { handleFetchForm }
