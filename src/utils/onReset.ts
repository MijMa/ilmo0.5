import { handleResetDatabase } from "src/handlers/handleResetDatabase";
import { handleFetchEventLists } from "src/handlers/network-handlers/fetch/handleFetchEventLists";
import { eventAmalgam } from "src/types/amalgamations";

type onresetTypes = {
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    setEventLists: React.Dispatch<React.SetStateAction<eventAmalgam | null>>
    setAllEvents: React.Dispatch<React.SetStateAction<any>>
};

const onReset = async (
    e: onresetTypes["e"],
    setEventLists: onresetTypes["setEventLists"],
    setAllEvents: onresetTypes["setAllEvents"]) =>
{
    e.preventDefault();
    await handleResetDatabase();
    const data = await handleFetchEventLists();
    setEventLists(data);
    setAllEvents({});
};

export { onReset };