import { tapahtuma } from "src/types/event-types";
import { ilmoittautumislomake } from "src/types/form-types";

export type eventAmalgam = {
    newEvents: tapahtuma[],
    upcomingEvents: tapahtuma[],
    pastEvents: tapahtuma[],
}