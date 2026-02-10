

//Makes a full date dd/mm/yyyy/hh/mm(ss) into an array with the different parts of the date in their own cells
export const dateToArray = (pasted: string | number): string[] => {
	const clean = (pasted.toString() || '').trim();

	// Split on any non-digits and return numeric parts within their own array cells
	if (/[^\d]/.test(clean)) {
		return clean.split(/[^\d]+/).filter(Boolean);
	} else return [];
}

//Makes a full date dd/mm/yyyy/hh/mm(ss) into an array with the different parts of the date in their own cells
//Takes into account the index of the element that the date is being pasted to, so that
// the code takes into account where it should splice more or less letters for example when pasting to year,
// it returns a array starting with a cell of four letters
export const dateToArrayByRef = (e: React.ClipboardEvent<HTMLInputElement>, pasted: string): string[] => {
	pasted = (pasted || '').trim();

	// 1) If there are separators, split on any non-digit run and return numeric parts in their own cells
	if (/[^\d]/.test(pasted)) {
		return pasted.split(/[^\d]+/).filter(Boolean);
	}

	//2) Baseline: Läpsitään arvoja alottavan ref alueen mukaan

	let string = pasted; //iterated string that we'll be splicing
	let index = e.currentTarget.name;
	const cellTemplate = [2, 2, 4, 2, 2]; //Note, this celltemplate is also in checkIfFull.ts
	const output = [];

	for (let i = 0; i < cellTemplate.length; i++) {
		if (string.length == 0) break;
		const sliced = string.slice(0, cellTemplate[i + Number(index)]);
		const rest = string.slice(cellTemplate[i + Number(index)], string.length);
		output.push(sliced);
		string = rest;
	}
	return output;
	
}
