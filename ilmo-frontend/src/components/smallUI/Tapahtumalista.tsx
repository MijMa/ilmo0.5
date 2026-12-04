import { Link } from "react-router-dom";
import { Tapahtuma } from "src/types/event-types";
import "src/styles/components/smallUI/tapahtumalista.css";

interface tapahtumalistaprops {
    headerText?: string;
    tapahtumat: Tapahtuma[] | null;
    linkToForm?: boolean; //Rows link to the event's sign-up form instead of opening overlay
    setOverlay?: React.Dispatch<React.SetStateAction<boolean>>;
    setClickedEvent?: React.Dispatch<React.SetStateAction<string | undefined>>,
    setClickedEvents?: React.Dispatch<React.SetStateAction<Tapahtuma[]>>;
}

//Ottaa vastaan kuhunkin tapahtumalistaukseen liittyvät tapahtumat, formit, osallistujat
//esim menneiden tapahtumien viisi tapahtumaa formia ja niihin liittyvät osallistujat 
//Palautustyyppi tulee suoraan React.FC:ltä
export const TapahtumaLista: React.FC<tapahtumalistaprops> = ({
    headerText,
    tapahtumat,
    linkToForm = false,
    setOverlay,
    setClickedEvent,
    setClickedEvents,
}) => {

    //kun tapahtumaa klikataan, lisätään tapahtuma overalyn käyttämään clickedevents listaan
    const activateOverlay = (tapahtuma: Tapahtuma) => {
        if (!setOverlay || !setClickedEvent || !setClickedEvents) return; //No overlay wired
        // setCurrentEvent(tapahtuma);
        setClickedEvents(events => {
            if (events.some(event => {return(event.id === tapahtuma.id)})) {
                setClickedEvent(tapahtuma.id)
                return events //Jos tapahtuma on jo listassa, ei tehdä mitään
            } else { //muutoin, lisätään tapahtuma klikattujen tapahtumien listaan
                setClickedEvent(tapahtuma.id)
                return [...events, tapahtuma]
            }
        })
        // tapahtuma.forms && setCurrentForm(tapahtuma.forms[0]);
        // tapahtuma.forms && setCurrentParticipants(tapahtuma.forms[0].participants ?? []);
        setOverlay(true);
    }

    const lista = tapahtumat?.map((tapahtuma, index) => {
        if (tapahtuma.forms === undefined) return; //The type allows forms? so this safeguards the rest of code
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

        const rowContent = (
            <>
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
            </>
        );

        //Public variant: the whole row is a link to the event's first sign-up form
        if (linkToForm && tapahtuma.forms[0]) {
            return(
                <Link
                    className="tapahtuma tapahtuma-link"
                    key={index}
                    to={`/ilmoittautuminen/${tapahtuma.forms[0].id}`}
                >
                    {rowContent}
                </Link>
            )
        }

        return(
            <div className="tapahtuma" key={index} onClick={() => activateOverlay(tapahtuma)}>
                {rowContent}
            </div>
        )
    })

    return (
        <>
            <div className="tapahtumaikonit">
                <div className="tapahtumanimi">
                    <div className="mainitem-otsikko">{headerText}</div>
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
