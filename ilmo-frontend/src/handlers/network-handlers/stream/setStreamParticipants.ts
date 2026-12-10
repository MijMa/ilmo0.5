import { FetchEventDataReturn } from "src/utils/services/fetchEventData";
import { ParticipantCounts } from "src/types/participant-types";

const backendURI = import.meta.env.VITE_BACKEND_URL;

type FetchEventDataArgs = (
    id: string,
    setParticipantCount: React.Dispatch<React.SetStateAction<FetchEventDataReturn | undefined>>
) => any;

// TODO fix, not receiving anything

//Masiinamielen teknisyyksiä: underlying transport is TCP connection, 
// but the stream itself is HTTP chunked response streaming 
const establishpantCountStream: FetchEventDataArgs = (id, setParticipantCount) => {
    const eventSource = new EventSource(backendURI + "/participantcountstream/" + id );

    // Each message carries all four counts
    eventSource.onmessage = (event) => {
        const counts: ParticipantCounts = JSON.parse(event.data);
        setParticipantCount((prev) => {
            if (!prev) { return; } else {
                return {...prev, participantCount: counts};
            }
        })
    };
    eventSource.onerror = (error) => {
        console.log("something went wrong with participant count stream:", error);
        eventSource.close();
    };

    return () => eventSource.close();
}

export { establishpantCountStream };