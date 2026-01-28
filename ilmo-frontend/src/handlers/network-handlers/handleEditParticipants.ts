import axios from "axios";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";


const handleEditParticipants = async (participantState: osallistuja[], formState: ilmoittautumislomake) => {
    const { VITE_BACKEND_URL } = import.meta.env;
    const tempParticipantObj = window.structuredClone(participantState);

    tempParticipantObj.forEach((Participant, key) => {
        const emailfield = formState.fields.find(field => field.type === "email");
        const namefield = formState.fields.find(field => field.type === "name");
        const mailFieldNum = emailfield!.order;
        const namefieldNum = namefield!.order;
        tempParticipantObj[key].userEmail = tempParticipantObj[key].answers[mailFieldNum].value as string;
        tempParticipantObj[key].name = tempParticipantObj[key].answers[namefieldNum].value as string;
    })

    try {
        const response = await axios.put(VITE_BACKEND_URL + "/participants/updatemany", tempParticipantObj);
        console.log("Participant changes succesful:", response.data);
    } catch (error) {
        console.error("Participant changes failed",  error);
    }
}

export { handleEditParticipants };