//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

import { Ilmoittautumislomake } from "./form-types";
export type Tapahtuma = components['eventDto'];

//Huom, lähettäessä tapahtumia, ID kentät voivat olla null/tyhjiä
export interface components {
    eventDto: {
        id: string; //stripped by backend zod validator on creation
        name: string;
        owner: string;
        //Fields left empty on the form come back as null from the backend
        //Most optional values should most likely be just nullable
        description?: string | null;
        place?: string | null;
        /** Format: date-time */
        startDate: string;
        endDate: string;
        maxParticipants: number | null;
        signupStarts?: string | null;
        signupEnds?: string | null;
        price?: number | null;
        // metaData?: {
        //     [key: string]: Record<string, never>;
        // };
        createdAt: string;
        updatedAt: string;
        bannerImgURL?: string | null;
        hideParticipantNames: boolean;
        maxReserveParticipants?: number | null; // half of maxParticipants rounded up, null = off
        forms?: Ilmoittautumislomake[];
        //quotas?: components["schemas"]["quota"][];
    };
    // quota: {
    //     group?: string;
    //     quota?: string;
    // };
}