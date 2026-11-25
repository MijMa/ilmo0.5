import { Tapahtuma } from "src/types/event-types";
import { TapahtumaLista } from "./Tapahtumalista";

interface TapahtumaHakuProps {
    hakusana: string;
    tapahtumat: Tapahtuma[];
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    setClickedEvent: React.Dispatch<React.SetStateAction<string | undefined>>;
    setClickedEvents: React.Dispatch<React.SetStateAction<Tapahtuma[]>>;
}


//Apufunktio, vertaa hakusanan viimeistä kirjainta tapahtuman nimen vastaavaa kirjainta vastaan
const selvitaJakso = (sana: string, tapahtumanimi: string): boolean => {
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
    setClickedEvent,
    setClickedEvents,
}) => {

    let hakutulosarr: any[] = [];

    for (let i = 0; i < tapahtumat.length; i++) {
        if (selvitaJakso(hakusana, tapahtumat[i].name)) {
            hakutulosarr.push(tapahtumat[i])
        }
    }

    return(
        <div className="mainitem">
            <div className="mainitem-otsikko" style={{height: "fit-content"}}>
                Hakutulokset:
            </div>
            <TapahtumaLista
                tapahtumat={hakutulosarr}
                setOverlay={setOverlay}
                setClickedEvent={setClickedEvent}
                setClickedEvents={setClickedEvents}
            />
        </div>
    )
}
