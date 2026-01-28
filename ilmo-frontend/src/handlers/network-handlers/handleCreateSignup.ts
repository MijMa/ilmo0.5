import axios from "axios";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import { editFormIntoAnswers } from "src/utils/editFormIntoAnswers";

const backendURI = import.meta.env.VITE_BACKEND_URL;

type handleCreateSignupType = (
    form: ilmoittautumislomake,
    participant: osallistuja,
    setHasSignedUp?: React.Dispatch<React.SetStateAction<boolean>>,
    setRequestSuccess?: React.Dispatch<React.SetStateAction<boolean | null>>,
) => void;

//Sends a post request to make a signup association to a form. Transforms formstate
const handleCreateSignup: handleCreateSignupType = async (form, participant, setHasSignedUp, setRequestSuccess) => {
    const tempParticipantObj = window.structuredClone(participant) as osallistuja;
    const tempFormObj = window.structuredClone(form) as ilmoittautumislomake;
    
    //Megaman hack jolla saadaan participantstateen ylätasolla kovakoodattu email ja name vastauskentistä
    const emailfield = tempFormObj.fields.find(field => field.type === "email");
    const namefield = tempFormObj.fields.find(field => field.type === "name");
    const mailFieldNum = emailfield!.order;
    const namefieldNum = namefield!.order;
    tempParticipantObj.userEmail = tempParticipantObj.answers[mailFieldNum].value as string;
    tempParticipantObj.name = tempParticipantObj.answers[namefieldNum].value as string;
    
    tempParticipantObj.formId = form.id;
    
    //poistaa fieldsin type propertyt, otsikot, pikkutekstit, asettaa answers listaan
    tempParticipantObj.answers = editFormIntoAnswers(form, tempParticipantObj).answers;

    try {
        const response = await axios.post(backendURI + "/form/" + form.id + "/signup", tempParticipantObj, {
                timeout: 800,
                headers: { 'Content-Type': 'application/json' },
            }
        );
        setHasSignedUp && setHasSignedUp(true);
        setRequestSuccess && setRequestSuccess(true);
        console.log("Submitting answers succesful:", response.data);
    } catch (error) {
        setHasSignedUp && setHasSignedUp(false);
        setRequestSuccess && setRequestSuccess(false);
        console.error("signup failed",  error);
    }
}

export { handleCreateSignup }