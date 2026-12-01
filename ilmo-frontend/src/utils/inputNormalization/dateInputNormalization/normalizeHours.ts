

type Result = { value: string; isFinal: boolean; nextFocus: boolean };


export function normalizeHours(digits: string, lastvalue?: boolean): Result {
  if (digits === "") return { value: "", isFinal: false, nextFocus: false };

  if (digits.length === 1) {
    const h = Number(digits);
    // If user types 3–9, auto‑pad and advance (since valid hours are 00–23)
    if ((h >= 3 && h <= 9) || lastvalue) {
      return { value: `0${h}`, isFinal: true, nextFocus: true };
    }
    return { value: digits, isFinal: false, nextFocus: false };
  }

  // Two digits
  let hours = Number(digits);
  if (hours > 23) hours = 23; // clamp to max which is 23, end of day is 00:00 on the next day
  return {
    value: hours < 10 ? `0${hours}` : `${hours}`,
    isFinal: true,
    nextFocus: true,
  };
}