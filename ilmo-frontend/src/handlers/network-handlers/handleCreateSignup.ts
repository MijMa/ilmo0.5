import axios from "axios";
import { Ilmoittautumislomake } from "src/types/form-types";
import { IlmoittautumisError } from "src/types/networkErrors/ilmoittautumisError";
import { Osallistuja } from "src/types/participant-types";
import { config } from "src/envconfig";

const backendURI = config.VITE_BACKEND_URL;

type handleCreateSignupType = (
    form: Ilmoittautumislomake,
    participant: Osallistuja,
) => any; //TODO properly type the return of this, consider a more generic return type to types folder

//Sends a post request to make a signup association to a form. Transforms formstate
//Also clears participantstate upon success
export const handleCreateSignup: handleCreateSignupType = async (
    form,
    participant,
) => {
    const tempParticipantObj = window.structuredClone(participant) as Osallistuja;
    const tempFormObj = window.structuredClone(form) as Ilmoittautumislomake;
    
    //Megaman hack jolla saadaan participantstateen ylätasolla kovakoodattu email ja name vastauskentistä
    const emailfield = tempFormObj.fields.find(field => field.type === "email");
    const namefield = tempFormObj.fields.find(field => field.type === "name");
    const mailFieldNum = emailfield!.order;
    const namefieldNum = namefield!.order;
    tempParticipantObj.userEmail = tempParticipantObj.answers[mailFieldNum].value as string;
    tempParticipantObj.name = tempParticipantObj.answers[namefieldNum].value as string;
    
    tempParticipantObj.formId = form.id;
    
    try {
        const response = await axios.post(backendURI + "/form/" + form.id + "/signup", tempParticipantObj, {
                timeout: 10_000, //the backend sends the confirmation email before replying
                headers: { 'Content-Type': 'application/json' },
        })
        console.log("Submitting answers succesful:", response.data);
        return response;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error("signup request failed",  error);
            const ilmoittautumisError: IlmoittautumisError = {
                status: error.response?.status ?? 0,
                message: error.response?.data?.error ?? error.message, //data.error = backend's AppError text
            }
            throw ilmoittautumisError;
        }
        console.error("signup request failed",  error);
        throw {
            status: 0,
            message: error instanceof Error ? error.message : "Something went wrong",
        } as IlmoittautumisError
    }
}