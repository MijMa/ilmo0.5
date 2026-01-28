

type Result = { value: string; isFinal: boolean; nextFocus: boolean };


export function normalizeMinutes(digits: string, lastvalue?: boolean): Result {
  if (digits === "") return { value: "", isFinal: false, nextFocus: false };

  if (digits.length === 1) {
    const m = Number(digits);
    // If user types 6–9, auto‑pad and advance (since valid minutes are 00–59)
    if ((m >= 6 && m <= 9) || lastvalue) {
      return { value: `0${m}`, isFinal: true, nextFocus: true };
    }
    return { value: digits, isFinal: false, nextFocus: false };
  }

  // Two digits
  let minutes = Number(digits);
  if (minutes > 59) minutes = 59; // clamp to max
  return {
    value: minutes < 10 ? `0${minutes}` : `${minutes}`,
    isFinal: true,
    nextFocus: true,
  };
}