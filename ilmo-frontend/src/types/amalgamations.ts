import { Tapahtuma } from "src/types/event-types";

export type eventAmalgam = {
    newEvents: Tapahtuma[],
    upcomingEvents: Tapahtuma[],
    pastEvents: Tapahtuma[],
}

// An event as GET /event/public-events sends it: no owner or timestamps,
// and its forms carry only their ids (for the sign-up link and participant counts)
export type PublicTapahtuma = Omit<Tapahtuma, "owner" | "createdAt" | "updatedAt" | "forms"> & {
    forms: { id: string }[];
};

//The public front page lists from GET /event/public-events, at most 10 events each
export type PublicEventLists = {
    openEvents: PublicTapahtuma[],       //Sign-up open now, soonest event first
    openingSoonEvents: PublicTapahtuma[], //Sign-up opens later, soonest opening first
}
