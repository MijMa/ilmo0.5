import { tapahtuma } from "src/types/event-types";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";

interface tapahtumalistaprops {
    tapahtumat: tapahtuma[] | null;
    setOverlay: React.Dispatch<React.SetStateAction<boolean>>;
    setCurrentEvent: React.Dispatch<React.SetStateAction<tapahtuma>>;
    setCurrentForm: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
    setCurrentParticipants: React.Dispatch<React.SetStateAction<osallistuja[]>>;
}

//Ottaa vastaan kuhunkin tapahtumalistaukseen liittyvät tapahtumat, formit, osallistujat
//esim menneiden tapahtumien viisi tapahtumaa formia ja niihin liittyvät osallistujat 
//Palautustyyppi tulee suoraan React.FC:ltä
export const TapahtumaLista: React.FC<tapahtumalistaprops> = ({
    tapahtumat,
    setOverlay,
    setCurrentEvent,
    setCurrentForm,
    setCurrentParticipants
}) => {
    //kun tapahtumaa klikataan, haetaan siihen kuuluva formi ja osallistujat overlayhyn
    const activateOverlay = (tapahtuma: tapahtuma) => {
        setCurrentEvent(tapahtuma);
        tapahtuma.forms && setCurrentForm(tapahtuma.forms[0]);
        tapahtuma.forms && setCurrentParticipants(tapahtuma.forms[0].participants ?? []);
        setOverlay(true);
    }

    const lista = tapahtumat?.map((tapahtuma, index) => {

        const datePart = new Date (tapahtuma.startDate).toLocaleDateString("fi-FI", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        });
        let timePart = new Date (tapahtuma.startDate).toLocaleTimeString("fi-FI", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        });
        //My idea of formatting time, not universal, can be customized if seen improper
        const formattedTime = datePart + " - " + timePart.replace(" klo ", " : ").replace(".", ":");

        return(
            <div className="tapahtuma" key={index} onClick={() => activateOverlay(tapahtuma)}>
                <div className="tapahtumanimi">
                    {tapahtuma.name}
                </div>
                <div className="tapahtumaosallistujat">
                    {
                        tapahtuma.forms[0].participants?.length}/{tapahtuma.maxParticipants 
                    }
                </div>
                <div className="tapahtumaaika">
                    {formattedTime}
                </div>
            </div>
        )
    })
    console.log("tapahtumat", tapahtumat);
    return (
        <>
            <div className="tapahtumaikonit">
                <div className="tapahtumanimi">
                    ☣Tapahtuman nimi
                </div>
                <div className="tapahtumaosallistujat">
                    👤
                </div>
                <div className="tapahtumaaika">
                    ⏱
                </div>
            </div>
            {
            (tapahtumat !== null && tapahtumat.length > 0) &&
            <div className="tapahtumatkentta">
                {lista}
            </div>
            }
            {
            (tapahtumat === null || tapahtumat === undefined) && <div>Failed to fetch event lists</div>
            }
        </>
    );
}
