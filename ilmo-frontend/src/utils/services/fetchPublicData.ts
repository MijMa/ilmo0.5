import { handleFetchPublicEvents } from "src/handlers/network-handlers/fetch/handleFetchPublicEvents";
import { handleFetchParticipantCount } from "src/handlers/network-handlers/fetch/handleFetchParticipantCount";
import { PublicEventLists } from "src/types/amalgamations";
import { ParticipantCounts } from "src/types/participant-types";
import { TestiJulkisetListat } from "src/tests&data/testData/eventListsTestData";

//Fetches the event lists shown on the public front page, then each listed form's participant count.
//The list endpoint sends no participants, so the counts come from the public count endpoint.
export const fetchPublicData = async (
    setTapahtumaListat: React.Dispatch<React.SetStateAction<null | PublicEventLists>>,
    setParticipantCounts: React.Dispatch<React.SetStateAction<Record<string, ParticipantCounts | null> | undefined>>,
    isLocalDev?: boolean
) => {

    //Localdev test lists keep their participants, so the rows count those and no counts are set
    if (isLocalDev) {
        setTapahtumaListat(TestiJulkisetListat);
        return;
    }

    const data = await handleFetchPublicEvents();
    setTapahtumaListat(data); //Returns null if backend call fails
    if (!data) return;

    //One count request per listed event's form, in parallel. A failed one stays null
    const formIds = [...data.openEvents, ...data.openingSoonEvents].map(event => event.forms[0].id);
    const counts = await Promise.all(formIds.map(formId => handleFetchParticipantCount(formId)));
    setParticipantCounts(Object.fromEntries(formIds.map((formId, i) => [formId, counts[i]])));
};
