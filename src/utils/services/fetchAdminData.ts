import { handleFetchAllEvents } from "src/handlers/network-handlers/fetch/handleFetchAllEvents";
import { handleFetchEventLists } from "src/handlers/network-handlers/fetch/handleFetchEventLists";
import { eventAmalgam } from "src/types/amalgamations";

export const fetchAdminData = async (
    setAllEvents: React.Dispatch<React.SetStateAction<any>>,
    setTapahtumaListat: React.Dispatch<React.SetStateAction<null | eventAmalgam>>
) => {

    const newEvents = await handleFetchAllEvents();
    setAllEvents(newEvents ?? {});
    const data = await handleFetchEventLists();
    setTapahtumaListat(data);
};
