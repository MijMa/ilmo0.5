import { kaikkitapahtumat } from "src/tests&data/testData/eventdata";
import { handleCreateEnF } from "src/handlers/network-handlers/handleCreateEnF";
import { kaikkiLomakkeet, kaikkiTestilomakkeet } from "src/tests&data/testData/formdata";
import { kaikkiosallistujat } from "src/tests&data/testData/participantdata";
import { handleCreateSignup } from "src/handlers/network-handlers/handleCreateSignup";
import { eventAmalgam } from "src/types/amalgamations";
import { Tapahtuma } from "src/types/event-types";
import { fetchAdminData } from "./fetchAdminData";

type onresetTypes = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    setAllEvents: React.Dispatch<React.SetStateAction<Tapahtuma[]>>,
    setTapahtumaListat: React.Dispatch<React.SetStateAction<eventAmalgam | null>>,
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
        if (!createdform) continue;
        //Signs up the participants written for this form, found by the form's test id
        const testFormId = kaikkiTestilomakkeet[i].id;
        const osallistujat = kaikkiosallistujat.filter(o => o.formId === testFormId);
        for (const osallistuja of osallistujat) {
            await handleCreateSignup(createdform, osallistuja);
        }
    }
    await fetchAdminData(setAllEvents, setTapahtumaListat);
};

export {createTestTableData};