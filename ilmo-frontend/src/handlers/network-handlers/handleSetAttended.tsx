import axios from "axios";

type SetAttendedTypes = (
    participantID: string,
    hasAttended: boolean,
) => SetAttendedResult;

type SetAttendedResult = Promise<{
    success: boolean;
    participatedID?: string;
    error?: any
}>;

const backendURI = import.meta.env.VITE_BACKEND_URL;

//network handler for setting attended status
const handleSetAttended: SetAttendedTypes = async (
    participantID,
    hasAttended
) => {

    try {
        const response = await axios.put(
            backendURI + "/participants/attend/" + participantID,
            {hasAttended: hasAttended},
            {
                timeout: 800,
                headers: {
                    'Content-Type': 'application/json',
                }
            }
        );
        return { success: true, deletedID: response.data };
    } catch (error) {
        console.error("Participant attendance request failed", error);
        return { success: false, error };
    }
}

export { handleSetAttended };