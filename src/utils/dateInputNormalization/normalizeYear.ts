

type Result = { value: string; isFinal: boolean; nextFocus: boolean };


export function normalizeYear(digits: string, lastvalue?: boolean): Result {
  // Empty input → nothing
  if (digits === "") return { value: "", isFinal: false, nextFocus: false };

  // If less than 4 digits, just return what the user typed
  if (digits.length < 4) {
    return { value: digits, isFinal: false, nextFocus: false };
  }

  // If 4 or more digits, normalize
  let year = Number(digits.slice(0, 4)); // only take first 4 digits

  if (year < 1) year = 1;       // clamp very low values
  if (year > 9999) year = 9999; // clamp very high values

  return {
    value: year.toString().padStart(4, "0"), // ensure 4 digits
    isFinal: true,
    nextFocus: true,
  };
}
