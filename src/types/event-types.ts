//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

import { ilmoittautumislomake } from "./form-types";
import { osallistuja } from "./participant-types";
export type tapahtuma = components['schemas']['eventDto'];

//Huom, lähettäessä tapahtumia, ID kentät voivat olla nulla, backendissa eivät
export interface components {
    schemas: {
        eventDto: {
            id: string | null;
            name: string;
            owner: string;
            description: string;
            place: string;
            /** Format: date-time */
            startDate: string;
            /** Format: date-time */
            endDate: string;
            /** Format: int32 */
            minParticipants: number;
            /** Format: int32 */
            maxParticipants: number;
            /** Format: date-time */
            signupStarts: string;
            /** Format: date-time */
            signupEnds: string;
            price: number;
            // metaData?: {
            //     [key: string]: Record<string, never>;
            // };
            createdAt: string;
            updatedAt: string;
            forms: ilmoittautumislomake[];
            //bannerImg?: string;
            //quotas?: components["schemas"]["quota"][];
            /** Format: double */
        };
        quota: {
            group?: string;
            quota?: string;
        };
    }
}