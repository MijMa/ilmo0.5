import { dateToArray } from "./dateToArray";
import { utcToHel } from "src/handlers/formHandlers/handleChangeEDate";

//Asettaa statesta valmiin ISOdate -arvon date inputin kenttiin
//Käytetään eventCreationFields näkymän lataamiseen useEffectissä
export const applyDatePartsToInputs = (
	value: string,
	refs: React.RefObject<HTMLInputElement | null>[],
) => {

    //Empty dates arrive as "", "null" or "undefined": leave the fields blank
    if (isNaN(new Date(value).getTime())) return;

    //UTC state value -> Helsinki time, divided into cells
    // 2026-12-19T14:32:00.000Z -> 2026-12-19T16:32 -> ["2026", "12", "19", "16", "32"]
    const dateparts = dateToArray(utcToHel(value));

    const mapping = {
        day: dateparts[2],
        month: dateparts[1],
        year: dateparts[0],
        hours: dateparts[3],
        minutes: dateparts[4]
    };

    const keys = ["day", "month", "year", "hours", "minutes"] as const; //Fancy new trick, freezes type

    for (let i = 0; i < dateparts.length; i++) {
        const el = refs[i].current;
        if (el) {
            el.value = mapping[keys[i]];
        } 
    }
    
    return;
}