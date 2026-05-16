//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

import { osallistuja } from "./participant-types";

export type ilmoittautumislomake = components['formDto'];

//Huom, backendissa ID:t ei saa olla null, täällä saa
export interface components {
    formDto: {
        id: string| null;
        eventId: string | null;
        fields: {
            order: number;
            label: string[];
            type: string;
            validators: string[];
            subFields: {
                order: number;
                label: string[];
                type: string;
                validators: string[];
                }[]
        }[];
        participants: osallistuja[] | null;
        // quota: {
        //     group?: string;
        //     quota?: string;
        // };
    };
}