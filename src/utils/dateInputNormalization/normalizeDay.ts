

type Result = { value: string; isFinal: boolean; nextFocus: boolean };


export function normalizeDay(digits: string, lastvalue?: boolean): Result {
  // Empty input → nothing
  if (digits === "") return { value: "", isFinal: false, nextFocus: false };

  // If only one digit
  if (digits.length === 1) {
    const d = Number(digits);
    // For days, if user types 4–9, we can auto‑pad with leading zero and advance
    if ((d >= 4 && d <= 9) || lastvalue) {
      return { value: `0${d}`, isFinal: true, nextFocus: true };
    }
    // Otherwise (0–3), let them continue typing
    return { value: digits, isFinal: false, nextFocus: false };
  }

  // If two digits
  let day = Number(digits);

  if (day === 0) day = 1; // treat "00" as "01"
  if (day > 31) day = 31; // clamp to max day

  return {
    value: day < 10 ? `0${day}` : `${day}`,
    isFinal: true,
    nextFocus: true,
  };
}
