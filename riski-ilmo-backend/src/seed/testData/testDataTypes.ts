//Shapes of the seed test data, copied from the frontend's types (ilmo-frontend/src/types)
//so the data files here stay identical to the frontend ones apart from their imports

export type Osallistuja = {
    id: string;
    formId: string | null;
    userEmail: string;
    name: string;
    hasAttended: boolean;
    createdAt?: string;
    order?: number;
    answers: {
        order: number;
        value: string;
        subFields: { order: number; value: string }[];
    }[];
};

export type Ilmoittautumislomake = {
    id: string;
    eventId: string;
    fields: {
        order: number;
        label: string | string[];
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
        }[];
    }[];
    participants?: Osallistuja[] | null;
};

export type Tapahtuma = {
    id: string;
    name: string;
    owner: string;
    description?: string | null;
    place?: string | null;
    startDate: string;
    endDate: string;
    maxParticipants: number | null;
    signupStarts?: string | null;
    signupEnds?: string | null;
    price?: number | null;
    createdAt: string;
    updatedAt: string;
    bannerImgURL?: string | null;
    hideParticipantNames: boolean;
    maxReserveParticipants?: number | null;
    forms?: Ilmoittautumislomake[];
};
