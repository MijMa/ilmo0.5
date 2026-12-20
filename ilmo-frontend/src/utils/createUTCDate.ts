import { localDateFromInput } from "src/handlers/formHandlers/handleChangeEDate";

//Builds the UTC state value from the five date fields, which hold Helsinki time.
// Returns "" while the date is incomplete, so half-typed dates never reach state.
// NOTE: Because all inputs are uncontrolled, only applyDatePartsToInputs needs to change dates to local values on mount
export const createUTCDate = (refs: React.RefObject<HTMLInputElement | null>[]): string => {
    const [day, month, year, hours, minutes] = refs.map(ref => ref.current?.value ?? "");

    //Day and month 0 would roll over to the previous month/year in Date.UTC
    if (Number(day) < 1 || Number(month) < 1 || year.length !== 4 || !hours || !minutes) {
        return "";
    }
    //2026-06-06T16:16 (Helsinki) -> 2026-06-06T13:16:00.000Z
    return localDateFromInput(year + '-' + month + '-' + day + 'T' + hours + ':' + minutes);
}