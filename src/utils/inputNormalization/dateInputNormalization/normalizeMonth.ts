

type Result = { value: string, isFinal: boolean, nextFocus: boolean };

//My if monster turned to logic by a machine mind
export function normalizeMonth(digits: string, lastvalue?: boolean): Result {
	//If no letters pass the digit regex test, insert nothing
	if (digits === "") return { value: "", isFinal: false, nextFocus: false };
	//If only one digit, check if its a 2-9 and adwance focus, else let the user continue typing
    //This allows user to type in 0 or 1 at the start of the field

    if (digits.length === 1) {
    	const d = Number(digits);
		if ((d >= 2 && d <= 9) || lastvalue) return { value: `0${d}`, isFinal: true, nextFocus: true };
		return { value: digits, isFinal: false, nextFocus: false }; // allow 0 or 1
    } 
    // length === 2
	let m = Number(digits);
	if (m === 0) m = 1; // treat "00" as "01"
	// if (m < 1) m = 1; //Similar dumb case covered just in case, removed for effiency
	if (m > 12) m = 12; // clamp big values to 12 since its a month
	return { value: m < 10 ? `0${m}` : `${m}`, isFinal: true, nextFocus: true };
}
