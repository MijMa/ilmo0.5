import axios from "axios";
import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";
import { config } from "src/envconfig";

type HandleEditParticipantsType = (
    participantState: Osallistuja[],
    formState: Ilmoittautumislomake,
) => Promise<{
    success: boolean;
    data: any;
}>;

const handleEditParticipants: HandleEditParticipantsType = async (participantState, formState) => {
    const { VITE_BACKEND_URL } = config;
    const tempParticipantObj = window.structuredClone(participantState);

    tempParticipantObj.forEach((_, key) => {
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
        return { success: true, data: response.data };
    } catch (error) {
        console.error("Participant changes failed",  error);
        return { success: false, data: error };
    }
}

export { handleEditParticipants };