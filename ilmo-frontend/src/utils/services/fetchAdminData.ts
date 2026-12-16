import { handleFetchAllEvents } from "src/handlers/network-handlers/fetch/handleFetchAllEvents";
import { handleFetchEventLists } from "src/handlers/network-handlers/fetch/handleFetchEventLists";
import { eventAmalgam } from "src/types/amalgamations";
import { TestiListat, TestiKaikkiTapahtumat } from "src/tests&data/testData/eventListsTestData";

export const fetchAdminData = async (
    setAllEvents: React.Dispatch<React.SetStateAction<any>>,
    setTapahtumaListat: React.Dispatch<React.SetStateAction<null | eventAmalgam>>,
    isLocalDev?: boolean
) => {

    if (isLocalDev) { //If using test dev event lists on admin main page, set em and return
        setAllEvents(TestiKaikkiTapahtumat);
        setTapahtumaListat(TestiListat);
        return;
    }

    const newEvents = await handleFetchAllEvents();
    setAllEvents(newEvents ?? {});

    const data = await handleFetchEventLists();
    setTapahtumaListat(data); //Returns null if backend call fails
};
