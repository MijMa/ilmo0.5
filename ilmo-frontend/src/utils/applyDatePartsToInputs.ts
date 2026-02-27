import { dateToArray } from "./dateToArray";

//Asettaa statesta valmiin ISOdate -arvon date inputin kenttiin
//Käytetään eventCreationFields näkymän lataamiseen useEffectissä
export const applyDatePartsToInputs = (
	value: string,
	refs: React.RefObject<HTMLInputElement | null>[],
) => {

    //Dividing the string into cells and slicing seconds, milliseconds.
    //  Original date value is in format yyyy/mm/dd/hh/mm (ss.msmsms) 
    const dateparts = dateToArray(value).slice(0, -2);

    console.log("value to spread from useEffect:", value);

    const mapping = {
        day: dateparts[2],
        month: dateparts[1],
        year: dateparts[0],
        minutes: dateparts[3],
        seconds: dateparts[4]
    };

    const keys = ["day", "month", "year", "minutes", "seconds"] as const; //Fancy new trick, freezes type

    for (let i = 0; i < dateparts.length; i++) {
        const el = refs[i].current;
        if (el) {
            el.value = mapping[keys[i]];
        } 
    }
    
    return;
}