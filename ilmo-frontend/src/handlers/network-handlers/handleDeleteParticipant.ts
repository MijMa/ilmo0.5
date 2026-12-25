import axios from "axios";
import { Osallistuja } from "src/types/participant-types";
import { config } from "src/envconfig";

type DeleteParticipant = (
    participantID: string,
) => DeleteParticipantResult;

type DeleteParticipantResult = Promise<{
    success: boolean;
    deletedID?: string;
    error?: any;
    participants?: Osallistuja[]
}>;

const backendURI = config.VITE_BACKEND_URL;

const handleDeleteParticipant: DeleteParticipant = async (participantID) => {
    try {
        const response = await axios.delete(
            backendURI + "/participants/delete/" + participantID,
            {
                timeout: 800,
                headers: { 
                    'Content-Type': 'application/json', 
                }
            }
        );
        console.log("Participant deletion successful:", response.data);
        // //Also delete the object from local state on successful delete request
        // delete(participantState[index]);
        return { success: true, deletedID: response.data.deletedID, participants: response.data.participants };

    } catch (error) {
        console.error("Participant deletion failed", error);
        return { success: false, error };
    }
};
export { handleDeleteParticipant };