

type Result = { value: string; isFinal: boolean; nextFocus: boolean };


export function normalizeSeconds(digits: string, lastvalue?: boolean): Result {
  if (digits === "") return { value: "", isFinal: false, nextFocus: false };

  if (digits.length === 1) {
    const s = Number(digits);
    // If user types 6–9, auto‑pad and advance
    if ((s >= 6 && s <= 9) || lastvalue) {
      return { value: `0${s}`, isFinal: true, nextFocus: true };
    }
    return { value: digits, isFinal: false, nextFocus: false };
  }

  // Two digits
  let seconds = Number(digits);
  if (seconds > 59) seconds = 59; // clamp to max
  return {
    value: seconds < 10 ? `0${seconds}` : `${seconds}`,
    isFinal: true,
    nextFocus: true,
  };
}
