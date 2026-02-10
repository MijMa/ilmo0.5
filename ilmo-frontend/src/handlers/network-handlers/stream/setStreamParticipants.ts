
const backendURI = import.meta.env.VITE_BACKEND_URL;

const establishpantCountStream = (id: string, setParticipantCount: React.Dispatch<React.SetStateAction<(number | null)[]>>) => {

    const eventSource = new EventSource(backendURI + "/participantcountstream/" + id );

    eventSource.onmessage = (event) => {
        const data = +JSON.parse(event.data);
        setParticipantCount((prev) => [data, prev[1]]);
    };
    eventSource.onerror = () => {
        eventSource.close();
    };

    return () => eventSource.close();
}

export { establishpantCountStream };