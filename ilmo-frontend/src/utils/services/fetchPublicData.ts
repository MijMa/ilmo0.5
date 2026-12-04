import { handleFetchPublicEvents } from "src/handlers/network-handlers/fetch/handleFetchPublicEvents";
import { eventAmalgam } from "src/types/amalgamations";
import { TestiListat } from "src/tests&data/testData/eventListsTestData";

//Fetches the event lists shown on the public front page
export const fetchPublicData = async (
    setTapahtumaListat: React.Dispatch<React.SetStateAction<null | eventAmalgam>>,
    isLocalDev?: boolean
) => {

    if (isLocalDev) { //If using test dev event lists on public main page, set em and return
        setTapahtumaListat(TestiListat);
        return;
    }

    const data = await handleFetchPublicEvents();
    setTapahtumaListat(data); //Returns null if backend call fails
};
