

type CancelUnallowedChar = (
    type: string | undefined,
    value: string | number | undefined | null,
) => boolean; //returns true if char should be disallowed/cancelled

export const cancelUnallowedChar: CancelUnallowedChar = (type, value) => {
    if (type) return false; //if no type is provided, don't use this
    if (type === "number") {
        const RegExp: RegExp = /^\d*\.?\d*$/;
        const bool = RegExp.test(value as string);
        if (bool) return false; //if pattern exists, no cancellation
        if (!bool) return true;
    }
    return false; //default case, no cancellation
}