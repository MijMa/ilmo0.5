import { eventAmalgam, PublicEventLists } from "src/types/amalgamations";

const emptyEventListObj: eventAmalgam = {
    newEvents: [],
    upcomingEvents: [],
    pastEvents: []
}

const emptyPublicEventListObj: PublicEventLists = {
    openEvents: [],
    openingSoonEvents: []
}

export { emptyEventListObj, emptyPublicEventListObj };
