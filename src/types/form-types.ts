//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

import { osallistuja } from "./participant-types";

export type ilmoittautumislomake = components['schemas']['formDto'];

//Huom, backendissa ID:t ei saa olla null, täällä saa
export interface components {
    schemas: {
        formDto: {
            id: string| null;
            eventId: string | null;
            fields: {
                order: number;
                label: string;
                type: string;
                value: string | string[];
                validators: string[];
                subFields: {
                    order: number;
                    label: string;
                    type: string;
                    value: string | string[];
                    validators: string[];
                    subFields: [];
                    }[]
            }[];
            participants: osallistuja[] | null;
        };
        // quota: {
        //     group?: string;
        //     quota?: string;
        // };
    }
}