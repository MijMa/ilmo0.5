import { tapahtuma } from "src/types/event-types";

export type eventAmalgam = {
    newEvents: tapahtuma[],
    upcomingEvents: tapahtuma[],
    pastEvents: tapahtuma[],
}