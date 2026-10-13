

import { Tapahtuma } from "src/types/event-types";
import { createUTCDate } from "../../createUTCDate";

//If a user inserts 1 into an imput, and uses tab to move to next input,
 // The input value will have 0 inserted before it(01) on blur. 
 // Blur event also triggers on submit.
export const fillMissingZero = (
    name: string,
    length: number,
    ref: React.RefObject<HTMLInputElement | null>,
    refs: React.RefObject<HTMLInputElement | null>[],
    setState: React.Dispatch<React.SetStateAction<Tapahtuma>>,
) => {

    if (ref.current && ref.current.value !== "" && Number(ref.current.value) !== 0) {
        while (ref.current.value.length < length ) {
            ref.current.value = '0' + ref.current.value;
        }
    }
    //We need these following line pairs so that the dates in the state are in a format that is acceptable to UTC ISO format
    const newStateDate = createUTCDate(refs);
    setState((prev) => ({...prev, [name]: newStateDate}));
    return;
}