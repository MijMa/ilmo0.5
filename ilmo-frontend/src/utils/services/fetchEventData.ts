import { handleFetchForm } from "src/handlers/network-handlers/fetch/handleFetchForm";
import { handleFetchNames } from "src/handlers/network-handlers/fetch/handleFetchNames";
import { handleFetchParticipantCount } from "src/handlers/network-handlers/fetch/handleFetchParticipantCount";
import { handleFetchSignupEvent } from "src/handlers/network-handlers/fetch/handleFetchSignupEvent";
import { tapahtuma } from "src/types/event-types";
import { ilmoittautumislomake } from "src/types/form-types";

type FetchEventData = (
	formId: string,
	signal?: AbortSignal
) => Promise<FetchEventDataReturn>;

export type FetchEventDataReturn = {
	eventData: tapahtuma | null,
	formData: ilmoittautumislomake | null,
	participantCount: (number | null)[],
	participantNames: { name: string }[] | null,
};

//Gets all the data associated with a event and by extension, signup form
// Used by useFetchEventData hook. 
// Participantstate not included as it's supposed to be hidden and it's not really a real thing 
export const fetchEventData: FetchEventData = async (formId, signal?) => {
	const [eventData, formData, participantCount, participantNames] = await Promise.all([
		handleFetchSignupEvent(formId, signal ),
		handleFetchForm(formId, signal),
		handleFetchParticipantCount(formId, signal),
		handleFetchNames(formId, signal),
	]);
	return { eventData, formData, participantCount, participantNames };
}
