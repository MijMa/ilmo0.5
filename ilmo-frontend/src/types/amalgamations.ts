import { Tapahtuma } from "src/types/event-types";

export type eventAmalgam = {
    newEvents: Tapahtuma[],
    upcomingEvents: Tapahtuma[],
    pastEvents: Tapahtuma[],
}