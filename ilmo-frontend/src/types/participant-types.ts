//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

export type Osallistuja = components['participantDto'];

//Huom, lähettäessä tapahtumia, ID kentät voivat olla nullia, backendissa eivät
export interface components {
    participantDto: {
        id: string;
        formId: string| null;
        userEmail: string;
        name: string;
        hasAttended: boolean;
        createdAt?: string;
        order?: number; //sign-up order, set by the backend
        answers: {
            order: number;
            value: string;
            subFields: {
                order: number;
                value: string;
                }[]
        }[];
    }
}

// Public counts from /form/:id/participants/count and the count stream.
// Everyone past maxParticipants is a reserve; a null limit means no limit / no reserve list.
export type ParticipantCounts = {
    participants: number;
    maxParticipants: number | null;
    reserveParticipants: number;
    maxReserveParticipants: number | null;
};