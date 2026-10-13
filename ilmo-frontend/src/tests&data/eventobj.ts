import { Tapahtuma } from "src/types/event-types";

//Used as a default empty placeholder event object
const emptyEvent: Tapahtuma = {
    id: "",
    name: "",
    owner: "",
    description: "",
    place: "",
    startDate: "",
    endDate: "",
    maxParticipants: 0,
    signupStarts: "",
    signupEnds: "",
    price: 0,
    // metaData: {},
    createdAt: "",
    updatedAt: "",
    bannerImgURL: "",
    hideParticipantNames: false,
    forms: [],
    //Not to be implemented in V1
    // quotas: [
    //     {
    //         group: "string",
    //         quota: "string",
    //     },
    // ],
}

export {emptyEvent};