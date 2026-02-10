//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

export type osallistuja = components['participantDto'];

//Huom, lähettäessä tapahtumia, ID kentät voivat olla nullia, backendissa eivät
export interface components {
    participantDto: {
        id: string | null;
        formId: string| null;
        userEmail: string;
        name: string;
        answers: {
            order: number;
            label: string
            value: string;
            subFields: {
                order: number;
                label: string;
                value: string;
                subFields: [];
                }[]
        }[];
    }
}