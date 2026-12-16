import { Tapahtuma } from "src/types/event-types";
import { eventAmalgam, PublicEventLists, PublicTapahtuma } from "src/types/amalgamations";
import { uusimmatTapahtumat, tulevatTapahtumat, menneetTapahtumat } from "./eventdata";
import { kaikkiTestilomakkeet } from "./formdata";
import { kaikkiosallistujat } from "./participantdata";

//Localdev mock data for the main pages (fetchAdminData and fetchPublicData).
//Stitched together from the test data in eventdata.ts, formdata.ts and participantdata.ts.
//The backend seeder (riski-ilmo-backend/src/seed/) has its own copy of this data.

// Gives an event its forms (matched by eventId), and each form its participants (by formId)
const yhdistäTapahtuma = (tapahtuma: Tapahtuma): Tapahtuma => ({
	...tapahtuma,
	forms: kaikkiTestilomakkeet
		.filter(lomake => lomake.eventId === tapahtuma.id)
		.map(lomake => ({
			...lomake,
			participants: kaikkiosallistujat.filter(osallistuja => osallistuja.formId === lomake.id),
		})),
});

const kaikkiTapahtumat = uusimmatTapahtumat
	.concat(tulevatTapahtumat, menneetTapahtumat)
	.map(yhdistäTapahtuma);

//Localdev mock data for the all events page (handleFetchAllEvents). Like getEventsByUserId
//on the backend it has every event, the latest starting first
export const TestiKaikkiTapahtumat: Tapahtuma[] = [...kaikkiTapahtumat]
	.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

//The lists below follow the same rules as listEventsForUser on the backend, so an event
//can show in several lists, like the comments in eventdata.ts describe
const nyt = new Date();
const kolmeKuukauttaSitten = new Date(nyt);
kolmeKuukauttaSitten.setMonth(nyt.getMonth() - 3);
const kolmenKuukaudenPäästä = new Date(nyt);
kolmenKuukaudenPäästä.setMonth(nyt.getMonth() + 3);

const aika = (iso: string) => new Date(iso).getTime(); //ISO date string to milliseconds

export const TestiListat: eventAmalgam = {
	//Created within the last 3 months, the 5 newest first
	newEvents: kaikkiTapahtumat
		.filter(t => aika(t.createdAt) >= kolmeKuukauttaSitten.getTime())
		.sort((a, b) => aika(b.createdAt) - aika(a.createdAt))
		.slice(0, 5),
	//Starts within the next 3 months, the 5 soonest first
	upcomingEvents: kaikkiTapahtumat
		.filter(t => aika(t.startDate) >= nyt.getTime() && aika(t.startDate) <= kolmenKuukaudenPäästä.getTime())
		.sort((a, b) => aika(a.startDate) - aika(b.startDate))
		.slice(0, 5),
	//Ended within the last 3 months, the 5 latest first
	pastEvents: kaikkiTapahtumat
		.filter(t => aika(t.endDate) >= kolmeKuukauttaSitten.getTime() && aika(t.endDate) <= nyt.getTime())
		.sort((a, b) => aika(b.startDate) - aika(a.startDate))
		.slice(0, 5),
};

//Sign-up open now, by the same null rules as listPublicEvents on the backend:
//no signupStarts = open since creation, no signupEnds = open until the event starts
const signupAuki = (t: Tapahtuma) =>
	(!t.signupStarts || aika(t.signupStarts) <= nyt.getTime()) &&
	(t.signupEnds ? aika(t.signupEnds) >= nyt.getTime() : aika(t.startDate) >= nyt.getTime());

//Gives the event the public type. Its forms still carry their participants at runtime,
//which the list rows count in localdev instead of fetching counts
const julkinen = (t: Tapahtuma): PublicTapahtuma => ({ ...t, forms: t.forms ?? [] });

//Localdev mock data for the public front page (fetchPublicData), 10 events per list
const lomakkeelliset = kaikkiTapahtumat.filter(t => (t.forms ?? []).length > 0);
export const TestiJulkisetListat: PublicEventLists = {
	//Sign-up open now, the event happening soonest first
	openEvents: lomakkeelliset
		.filter(signupAuki)
		.sort((a, b) => aika(a.startDate) - aika(b.startDate))
		.slice(0, 10)
		.map(julkinen),
	//Sign-up opens later, the soonest opening first
	openingSoonEvents: lomakkeelliset
		.filter(t => t.signupStarts && aika(t.signupStarts) > nyt.getTime())
		.sort((a, b) => aika(a.signupStarts ?? "") - aika(b.signupStarts ?? ""))
		.slice(0, 10)
		.map(julkinen),
};
