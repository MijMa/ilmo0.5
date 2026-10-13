

import { dateToArrayByRef } from "src/utils/dateToArray";
import { 
    handleDayChange,
    handleMonthChange,
    handleYearChange,
	handleHourChange,
    handleMinuteChange,
    handleSecondsChange
} from "../../handlers/formHandlers/dateChangers";
import { Tapahtuma } from "src/types/event-types";


/* Huom, tapa tyypittää funktio, tyyppiobjektille pitää antaa instanssi sen käyttämästä tyypistä 
 jotta sitä voi käyttää */ 
type DateChangeHandlerType = (
	name: string,
	setState: React.Dispatch<React.SetStateAction<Tapahtuma>>,
	refs: React.RefObject<HTMLInputElement | null>[],
	inputRef: React.RefObject<HTMLInputElement | null>,
	nextInputRef?: React.RefObject<HTMLInputElement | null>,
	lastvalue?: boolean
) => void;

/* 
	pasting logic, works for number strings that are length.
	Breaks react's controlled input standard as the values are fetched trough 
	refs and not directly from state
	Alternative would be to access and alter state directly, and state changes would propagate to the associated inputs
*/
export const handleDatePaste = (
	e: React.ClipboardEvent<HTMLInputElement>,
	name: string,
	setState: React.Dispatch<React.SetStateAction<Tapahtuma>>,
	refs: React.RefObject<HTMLInputElement | null>[],
) => {

	e.preventDefault(); //This has to be done early so that my code is in full control

	const text = e.clipboardData.getData("text");
	const refNameIndex = Number((e.currentTarget.name).replace(/\D/g, ''));

	//Full date paste case
	const dateArray = dateToArrayByRef(e, text); //Note: This function does most of the work
	const changers: DateChangeHandlerType[] = 
		[handleDayChange, handleMonthChange, handleYearChange, handleHourChange, handleMinuteChange];
		
	for (let i = 0; i < dateArray.length; i++) {
		const refIteratorIndex = i + refNameIndex;
		if (refs[refIteratorIndex]?.current) {
			const currentDateArrVal = dateArray[i];
			refs[refIteratorIndex].current!.value = currentDateArrVal;

			//Creating new event objects to trick react into being able to call onchange
			// The fault here is that I'm using react refs and especially the react onchange events
			// which give us React.ClipboardEvent<HTMLInputElement> or React.changeEvent<...>
			// These are a part of the react ecosystem. React only calls the onchangers when it sees
			// a native input event, and here I'm constructing those native input events to construct
			// synthetic events that fit react's synthetic event structure (a react event that wraps native input event)
			//	 If react thinks that the event has not changed, it won't run any associated handlers
			//	 Changing only a refs value does not affect state values, since handlers wont't run

			// again, really dumb design but wanted to do it, I would be much better off using a state variable
			// reflecting, the better way to do this woulda been either vanilla js getelementbyId refs
			// and an el.addEventListener("input", (e) => {...} on each input, this was just insane
			//  Now this is just a react + vanilla js uncontrolled component abomination
			const ev = new InputEvent("input", {
				bubbles: true,          // React listens for bubbled events
				cancelable: false,       // optional, but safe
				inputType: "insertText",	// describes the change
				data: currentDateArrVal          // the inserted text
			});
			refs[i + refNameIndex].current?.dispatchEvent(ev); //This updates a new event target into the created event

			changers[refIteratorIndex](name, setState, refs, refs[refIteratorIndex], refs[refIteratorIndex+1], true);
		};
	}

	// default case; do nothing
};

