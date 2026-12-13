import { Link } from "react-router-dom";
import { Tapahtuma } from "src/types/event-types";
import { PublicTapahtuma } from "src/types/amalgamations";
import { ParticipantCounts } from "src/types/participant-types";
import "src/styles/components/smallUI/tapahtumalista.css";

interface tapahtumalistaprops {
    headerText?: string;
    //Admin pages pass full events, the public page passes PublicTapahtuma (form ids only)
    tapahtumat: (Tapahtuma | PublicTapahtuma)[] | null;
    linkToForm?: boolean; //Rows link to the event's sign-up form instead of opening overlay
    //Fetched counts by form id. Without it, rows count the forms' participants
    participantCounts?: Record<string, ParticipantCounts | null>;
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
    participantCounts,
    setOverlay,
    setClickedEvent,
    setClickedEvents,
}) => {

    //kun tapahtumaa klikataan, lisätään tapahtuma overalyn käyttämään clickedevents listaan
    const activateOverlay = (tapahtuma: Tapahtuma | PublicTapahtuma) => {
        if (!setOverlay || !setClickedEvent || !setClickedEvents) return; //No overlay wired
        //Public events have no owner and never open the overlay.
        if (!("owner" in tapahtuma)) return;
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

        const lomake = tapahtuma.forms[0]; //undefined when the event has no form
        //Public forms have no participants field, so those rows use the fetched counts
        let osallistujamäärä: number | undefined;
        if (participantCounts) { //Stays undefined until this form's count is fetched
            osallistujamäärä = participantCounts[lomake?.id ?? ""]?.participants;
        } else if (lomake && "participants" in lomake) {
            osallistujamäärä = lomake.participants?.length;
        }

        const rowContent = (
            <>
                <div className="tapahtumanimi">
                    {tapahtuma.name}
                </div>
                <div className="tapahtumaosallistujat">
                    {osallistujamäärä ?? "-"}
                    {tapahtuma.maxParticipants != null && "/" + tapahtuma.maxParticipants}
                </div>
                <div className="tapahtumaaika">
                    {formattedTime}
                </div>
            </>
        );

        //Public variant: the whole row is a link to the event's first sign-up form
        if (linkToForm && lomake) {
            return(
                <Link
                    className="tapahtuma tapahtuma-link"
                    key={index}
                    to={`/ilmoittautuminen/${lomake.id}`}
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
