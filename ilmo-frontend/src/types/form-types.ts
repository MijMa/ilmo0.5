//Tää event-types paketti pitää joskus ladata tähän(package.json ja sieltä eventsignup_backend-types)

import { Osallistuja } from "./participant-types";

export type Ilmoittautumislomake = components['formDto'];

//Huom, backendissa ID:t ei saa olla null, täällä saa
export interface components {
    formDto: {
        id: string;
        eventId: string;
        fields: {
            order: number;
            label: string | string[]; //String[] is for sigular radio elements (so each of them does not have +)
            type: string;
            groupNumber: number | null;
            groupedTo: string[];
            validators: string[];
            subFields: {
                order: number;
                label: string | string[];
                type: string;
                groupNumber: number | null;
                groupedTo: string[];
                opens: boolean;
                validators: string[];
                // subFields: {...}Tähän vois tehdä rekursiivisen tyypin jos haluaa tehdä
                //  superdynaamista jälkeä(täl hetkel CreateEfields on kovakoodattu 2 tasoiseksi)
                }[];
        }[];
        participants?: Osallistuja[] | null; //on overlay, forms obj does not have participants
        //Ideally the above type would be required and a seperate type would be made for the overlay view
        // quota: {
        //     group?: string;
        //     quota?: string;
        // };
    };
}