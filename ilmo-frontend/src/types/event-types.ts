//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

import { Ilmoittautumislomake } from "./form-types";
export type Tapahtuma = components['eventDto'];

//Huom, lähettäessä tapahtumia, ID kentät voivat olla nulla, backendissa eivät
export interface components {
    eventDto: {
        id: string;
        name: string;
        owner: string;
        description: string;
        place: string;
        /** Format: date-time */
        startDate: string;
        endDate: string;
        maxParticipants: number;
        signupStarts?: string;
        signupEnds?: string;
        price: number;
        // metaData?: {
        //     [key: string]: Record<string, never>;
        // };
        createdAt: string;
        updatedAt: string;
        bannerImgURL?: string;
        hideParticipantNames: boolean;
        forms?: Ilmoittautumislomake[];
        //quotas?: components["schemas"]["quota"][];
    };
    // quota: {
    //     group?: string;
    //     quota?: string;
    // };
}