
import { normalizeDay } from "src/utils/dateInputNormalization/normalizeDay";
import { normalizeMonth } from "src/utils/dateInputNormalization/normalizeMonth";
import { normalizeYear } from "src/utils/dateInputNormalization/normalizeYear";
import { normalizeMinutes } from "src/utils/dateInputNormalization/normalizeMinutes";
import { normalizeSeconds } from "src/utils/dateInputNormalization/normalizeSeconds";
import { tapahtuma } from "src/types/event-types";
import { createUTCDate } from "src/utils/createUTCDate";


export const handleDayChange = (
	name: string,
	setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
	dateContainerRef: React.RefObject<any>,
	refs: React.RefObject<HTMLInputElement>[],
	inputRef: React.RefObject<HTMLInputElement>,
	nextInputRef?: React.RefObject<HTMLInputElement>,
	lastvalue?: boolean
) => {

	//Digit regex test, throws out non digits. Technically exessive as onkeydown already prevents letters
	const digits = inputRef.current!.value.replace(/\D/g, '').slice(0,2);
	const res = normalizeDay(digits, lastvalue);
	inputRef.current!.value = res.value;
	
	const newStateDate = createUTCDate(refs); //2026-06-06T16:16:00.000Z
	setState((prev) => ({...prev, [name]: newStateDate}));
	
	if (res.nextFocus && !!nextInputRef) {
		nextInputRef.current?.focus();
		//Selection of next field on next paint frame since focus + immediate select conflicts, need both focus and select
		requestAnimationFrame(() => {
  			nextInputRef.current?.select();
		});
	}
};


//Month
export const handleMonthChange = (
	name: string,
	setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
	dateContainerRef: React.RefObject<any>,
	refs: React.RefObject<HTMLInputElement>[],
	inputRef: React.RefObject<HTMLInputElement>,
	nextInputRef?: React.RefObject<HTMLInputElement>,
	lastvalue?: boolean
) => {

	const digits = inputRef.current!.value.replace(/\D/g, '').slice(0,2);
	const res = normalizeMonth(digits, lastvalue);
	
	const newStateDate = createUTCDate(refs);
	setState((prev) => ({...prev, [name]: newStateDate}));
	inputRef.current!.value = res.value;
	
	if (res.nextFocus && !!nextInputRef) {
		nextInputRef.current?.focus();
		requestAnimationFrame(() => {
  			nextInputRef.current?.select();
		});
	}
};


//Year
export const handleYearChange = (
	name: string,
	setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
	dateContainerRef: React.RefObject<any>,
	refs: React.RefObject<HTMLInputElement>[],
	inputRef: React.RefObject<HTMLInputElement>,
	nextInputRef?: React.RefObject<HTMLInputElement>,
	lastvalue?: boolean
) => {

	const digits = inputRef.current!.value.replace(/\D/g, '').slice(0,4);
	const res = normalizeYear(digits, lastvalue);
	
	const newStateDate = createUTCDate(refs);
	setState((prev) => ({...prev, [name]: newStateDate}));
	inputRef.current!.value = res.value;

	if (res.nextFocus && !!nextInputRef) {
		nextInputRef.current?.focus();
		requestAnimationFrame(() => {
  			nextInputRef.current?.select();
		});
	}
};


//Minutes
export const handleMinuteChange = (
	name: string,
	setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
	dateContainerRef: React.RefObject<any>,
	refs: React.RefObject<HTMLInputElement>[],
	inputRef: React.RefObject<HTMLInputElement>,
	nextInputRef?: React.RefObject<HTMLInputElement>,
	lastvalue?: boolean
) => {

	const digits = inputRef.current!.value.replace(/\D/g, '').slice(0,2);
	const res = normalizeMinutes(digits, lastvalue);
	
	const newStateDate = createUTCDate(refs);
	setState((prev) => ({...prev, [name]: newStateDate}));
	inputRef.current!.value = res.value;

	if (res.nextFocus && !!nextInputRef) {
		nextInputRef.current?.focus();
		requestAnimationFrame(() => {
  			nextInputRef.current?.select();
		});
	}
};


//Seconds
export const handleSecondsChange = (
	name: string,
	setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
	dateContainerRef: React.RefObject<any>,
	refs: React.RefObject<HTMLInputElement>[],
	inputRef: React.RefObject<HTMLInputElement>,
	nextInputRef?: React.RefObject<HTMLInputElement>,
	lastvalue?: boolean
) => {

	const digits = inputRef.current!.value.replace(/\D/g, '').slice(0,2);
	const res = normalizeSeconds(digits, lastvalue);
	
	const newStateDate = createUTCDate(refs);
	setState((prev) => ({...prev, [name]: newStateDate}));
	inputRef.current!.value = res.value;

	if (res.nextFocus) {
		requestAnimationFrame(() => {
  			inputRef.current?.blur();
		});
	}
};
