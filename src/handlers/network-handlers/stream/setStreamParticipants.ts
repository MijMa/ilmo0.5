

const establishpantCountStream = (id: string, setParticipantCount: React.Dispatch<React.SetStateAction<(number | null)[]>>) => {

    const eventSource = new EventSource("http://localhost:3000/" + "participantcountstream/" + id );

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