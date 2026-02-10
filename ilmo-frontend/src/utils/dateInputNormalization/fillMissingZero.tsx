

import { tapahtuma } from "src/types/event-types";
import { createUTCDate } from "../createUTCDate";


export const fillMissingZero = (
    name: string,
    length: number,
    ref: React.RefObject<HTMLInputElement | null>,
    refs: React.RefObject<HTMLInputElement | null>[],
    setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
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