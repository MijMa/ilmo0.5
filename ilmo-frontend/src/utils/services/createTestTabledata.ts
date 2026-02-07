import { kaikkitapahtumat } from "src/tests&data/testData/eventdata";
import { handleCreateEnF } from "src/handlers/network-handlers/handleCreateEnF";
import { kaikkiLomakkeet } from "src/tests&data/testData/formdata";
import { kaikkiosallistujat } from "src/tests&data/testData/participantdata";
import { handleCreateSignup } from "src/handlers/network-handlers/handleCreateSignup";
import { eventAmalgam } from "src/types/amalgamations";
import { tapahtuma } from "src/types/event-types";
import { fetchData } from "./fetchData";

type onresetTypes = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    setAllEvents: React.Dispatch<React.SetStateAction<tapahtuma[]>>,
    setTapahtumaListat: React.Dispatch<React.SetStateAction<null | eventAmalgam>>,
) => Promise<void>;

const createTestTableData: onresetTypes = async (
    e,
    setAllEvents,
    setTapahtumaListat,
) => {
    
    e.preventDefault();
    for (let i = 0; i < kaikkitapahtumat.length; i++) {
        const createdobjects = await handleCreateEnF(kaikkitapahtumat[i], kaikkiLomakkeet[i])
        const createdform = createdobjects.data?.forms[0];
        if (createdform && createdform.fields.length < 4) {
            await handleCreateSignup(createdform, kaikkiosallistujat[0]),
            await handleCreateSignup(createdform, kaikkiosallistujat[1]),
            await handleCreateSignup(createdform, kaikkiosallistujat[2])
        } else if (createdform && createdform.fields.length > 4) {
            await handleCreateSignup(createdform, kaikkiosallistujat[3]),
            await handleCreateSignup(createdform, kaikkiosallistujat[1]),
            await handleCreateSignup(createdform, kaikkiosallistujat[2])
        }
    }
    await fetchData(setAllEvents, setTapahtumaListat);
};

export {createTestTableData};