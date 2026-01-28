import { kaikkitapahtumat } from "src/tests&data/testData/eventdata";
import { tapahtuma } from "src/types/event-types";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import { TapahtumaLista } from "../overlay/Tapahtumalista";

interface TapahtumaHakuProps {
    hakusana: string;
    tapahtumat: tapahtuma[];
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    setCurrentEvent: React.Dispatch<React.SetStateAction<tapahtuma>>;
    setCurrentForm: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
    setCurrentParticipants: React.Dispatch<React.SetStateAction<osallistuja[]>>;
}

//Apufunktio, vertaa hakusanan viimeistä kirjainta tapahtuman nimen vastaavaa krijainta vastaan
const selvitaJakso = (sana: string, tapahtumanimi: string) :boolean => {
    const hakusanaPituus = sana.length;
    const vertailusana = tapahtumanimi.slice(0, hakusanaPituus)
    const hakuKirjain = sana.slice(-1);
    const tapahtumaKirjain = vertailusana.slice(-1);

    if (sana && tapahtumanimi) {
        if (hakuKirjain.toLowerCase() === tapahtumaKirjain.toLowerCase()) {
            if (hakusanaPituus === 1) {
                return true;
            } else return selvitaJakso(sana.slice(0, -1), tapahtumanimi.slice(0, -1));
        } else return false;
    } else return false;
        
}

//Palauttaa valmiit HTML elementit, vaatii hakusanan ja datanlähteen(kovakoodattuna)
export const TapahtumaHaku: React.FC<TapahtumaHakuProps> = ({
    hakusana,
    tapahtumat,
    setOverlay,
    setCurrentEvent,
    setCurrentForm,
    setCurrentParticipants
}) => {

    let hakutulosarr: any[] = [];

    for (let i = 0; i < tapahtumat.length; i++) {
        if (selvitaJakso(hakusana, tapahtumat[i].name)) {
            hakutulosarr.push(tapahtumat[i])
        }
    }

    return(
        <TapahtumaLista
            tapahtumat={hakutulosarr}
            setOverlay={setOverlay}
            setCurrentEvent={setCurrentEvent}
            setCurrentForm={setCurrentForm}
            setCurrentParticipants={setCurrentParticipants}

        />
    )
}
