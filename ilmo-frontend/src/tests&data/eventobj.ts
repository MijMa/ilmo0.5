import { tapahtuma } from "src/types/event-types";
import { ilmoittautumislomake } from "src/types/form-types";

//Used as a default empty placeholder event object
const emptyEvent: tapahtuma = {
    id: "",
    name: "",
    owner: "",
    description: "",
    place: "",
    startDate: "",
    endDate: "",
    minParticipants: 0,
    maxParticipants: 0,
    signupStarts: "",
    signupEnds: "",
    price: 0,
    // metaData: {},
    createdAt: "",
    updatedAt: "",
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