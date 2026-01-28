import { tapahtuma } from "src/types/event-types";
import { kaikkitapahtumat } from "src/tests&data/testData/eventdata";
import { handleCreateEnF } from "src/handlers/network-handlers/handleCreateEnF";
import { kaikkiLomakkeet } from "src/tests&data/testData/formdata";
import { kaikkiosallistujat } from "src/tests&data/testData/participantdata";
import { handleCreateSignup } from "src/handlers/network-handlers/handleCreateSignup";
import { ilmoittautumislomake } from "src/types/form-types";

type onresetTypes = {
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
};

const createTestTableData = async (e: onresetTypes["e"]) => {
    e.preventDefault();
    for (let i = 0; i < kaikkitapahtumat.length; i++) {
        const createdobjects = await handleCreateEnF(kaikkitapahtumat[i], kaikkiLomakkeet[i])
        const createdform = createdobjects.data?.forms[0];
        createdform && (
            handleCreateSignup(createdform, kaikkiosallistujat[0]),
            handleCreateSignup(createdform, kaikkiosallistujat[1]),
            handleCreateSignup(createdform, kaikkiosallistujat[2])
        )
    }
};

export {createTestTableData};