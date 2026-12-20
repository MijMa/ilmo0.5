import { Tapahtuma } from "src/types/event-types";


type HandleChangeEvent = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    state: Tapahtuma,
    setState: React.Dispatch<React.SetStateAction<Tapahtuma>>,
) => void;

// UTC → Helsinki for display, apply time shift and formatting
//  winter +2 summer +3
// For example 2024-12-11T06:00:00.000Z -> 2024-12-11T08:00
export function utcToHel(utcISOString: string) {
    const utcDate = new Date(utcISOString); //Tää pitää uudelleenmiettiä! TODO
    //en-CA koska se muistuttaa paremmin sellaista date arvoa jota new Date() haluaa (YYYY-MM-DD)
    const helString = utcDate.toLocaleString("en-CA", {
        timeZone: "Europe/Helsinki",
        hour12: false,
    });
    return helString.replace(",", "").replace(" ", "T").slice(0, 16);
}

//This code brought to you by lack of complete native date library(Where Temporal?)
//Gets the HEL date from input in the YYYY-MM-DDThh:mm format
// and changes it to ISO string format according to the given date's offset.
// Example: 2024-12-11T10:00 -> 2024-12-11T08:00:00.000Z
export function localDateFromInput(value: string) {
    if (!value || !value.includes("T")) {
        throw new Error("Invalid time format on changeDate"); // throw, or handle however you want
    }
    //Luodaan Date(ilman lokaalin koneen timeshiftiä) parametristringistä
    //Jos käytetään puhtaasti new Date(value), 
    // Date tulkitsee valuen olevan HEL ajassa ja miinustaa -2/3h
    const [datePart, timePart] = value.split("T");
    const [y, m, d] = datePart.split("-").map(Number);
    const [hh, mm] = timePart.split(":").map(Number);
    const helLocal = new Date(Date.UTC(y, m - 1, d, hh, mm));

    //Tämän avulla tehdään UTCDate ajasta HEL aika. Muunnoksessa otetaan huomioon
    // annettavan ajan aikavyöhyke, niin että annetusta ajasta riippuen, siihen
    // lisätään suomen kesä tai talviaika riippuen siitä mihin kohtaan alkuperäinen
    // UTC aika osuu. Eli saadaan aika jossa +2/3h merkkijonona
    const itlFormat = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Helsinki',
        hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    const parseResult = itlFormat.format(helLocal);

    //Nyt sitten parsitaan luodusta hel merkkijonosta uusi Date objekti taas ilman
    // lisättyä aikavyöhykettä, se lisättiin päivämäärän mukaisesti Intl formatoijalla
    const newISOCompDate = parseResult.replaceAll("/", "-").replace(",", "T").replaceAll(" ", "");
    const [datePart2, timePart2] = newISOCompDate.split("T").slice(0, 16);
    const [m2, d2, y2] = datePart2.split("-").map(Number);
    const [hh2, mm2] = timePart2.split(":").map(Number);
    const newTest = new Date(Date.UTC(y2, m2 -1, d2, hh2, mm2));
    const finalOffset = newTest.getTime() - helLocal.getTime();
    const finalTime = new Date(helLocal.getTime() - finalOffset);

    return finalTime.toISOString();
}

//Muuttaa päivämäärän muodosta YYYY-MM-DDTHH:mm -> YYYY-MM-DDTHH:mm:ss.sssZ
// ja päivittää staten muutettuun arvoon
const handleChangeEDate: HandleChangeEvent = (e, state, setState) => {
    const { name, value } = e.currentTarget;
    const tempstate = window.structuredClone(state);
    const utcISO = localDateFromInput(value);

    (tempstate as Record<string, any>)[name] = utcISO;
    setState(tempstate);
}

export { handleChangeEDate };