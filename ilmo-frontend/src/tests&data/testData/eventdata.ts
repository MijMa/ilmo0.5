import { Tapahtuma } from "src/types/event-types";
import { addToCurrentDate } from "./testDateFunctions";

//Huomaa export const kaikkitapahtumat
//Kaikkitapahtumat käytetään createTestTableDatassa jota kutsutaan
//Kun testidataa seedataan backendiin/tietokantaan (Myös kaikkiLomakkeet, kaikkiosallistujat)

//The comments naming Koti.tsx lists follow the createdAt values written here. The seed button
//can't set createdAt (the backend sets it on creation), so after seeding "Uusimmat luodut"
//shows the 5 events that the seeder created last.

export const uusimmatTapahtumat :Tapahtuma[] = [
	//Also in "Tulevat tapahtumat": created today and starts in 24 days
	{
		id: "00000001",
		name: "Iso tapahtuma",
		owner: "admin",
		description: "mennään yhdessä Tapahtumapaikalle",
		place: "Tapahtumapaikka",
		maxParticipants: 20,
		price: 0,
		startDate: addToCurrentDate(0,0,24,0,0,0),
		endDate: addToCurrentDate(0,0,24,1,0,0),
		signupStarts: addToCurrentDate(0,0,-1,0,0,0),
		signupEnds: addToCurrentDate(0,0,23,0,0,0),
		createdAt: addToCurrentDate(0,0,0,2,0,0),
		updatedAt: addToCurrentDate(0,0,0,2,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
	},
	//Also in "Tulevat tapahtumat": created today and starts in 26 days
	{
		id: "00000002",
		name: "Pikkutapahtuma",
		owner: "admin",
		description: "Mennään yhdessä pikkutapahtumapaikka",
		place: "pikkutapahtumapaikka",
		maxParticipants: 15,
		price: 0,
		startDate: addToCurrentDate(0,0,26,0,0,0),
		endDate: addToCurrentDate(0,0,26,1,0,0),
		signupStarts: addToCurrentDate(0,0,-1,0,0,0),
		signupEnds: addToCurrentDate(0,0,25,0,0,0),
		createdAt: addToCurrentDate(0,0,0,1,0,0),
		updatedAt: addToCurrentDate(0,0,0,1,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
	},	
	//Also in "Tulevat tapahtumat": created today and starts in 30 days
	{
		id: "00000003",
		name: "Groups&OpensTesti",
		owner: "admin",
		description: "Avautuvia kenttiä, ryhmittelyjä",
		place: "Ilmo0.8",
		maxParticipants: 100,
		price: 0,
		startDate: addToCurrentDate(0,0,30,0,0,0),
		endDate: addToCurrentDate(0,0,30,1,0,0),
		signupStarts: addToCurrentDate(0,0,-1,0,0,0),
		signupEnds: addToCurrentDate(0,0,30,0,0,0),
		createdAt: addToCurrentDate(0,0,0,0,0,0),
		updatedAt: addToCurrentDate(0,0,0,0,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
  	},
]

//here the iso tapahtuma and pikkutapahtuma show first,
// they show first in the 2 uppermost lists
export const tulevatTapahtumat :Tapahtuma[] = [
	//Also in "Uusimmat luodut tapahtumat": created 2 months ago, which is within that list's
	//3 months, and it is among the 5 newest
	{
		id: "00000006",
		name: "ATK-YTP",
		owner: "admin",
		description: "yhteistoimintaa yhdessä",
		place: "joku kiva kaupunki",
        maxParticipants: 69,
        price: 0,
        startDate: addToCurrentDate(0,1,15,0,0,0),
        endDate: addToCurrentDate(0,1,15,2,0,0),
        signupStarts: addToCurrentDate(0,0,-1,0,0,0),
        signupEnds: addToCurrentDate(0,1,15,0,0,0),
        createdAt: addToCurrentDate(0,-2,0,0,0,0),
        updatedAt: addToCurrentDate(0,-2,0,0,0,0),
        hideParticipantNames: false,
        forms: []
		// metaData: {},
  	},
	//Also in "Uusimmat luodut tapahtumat": created 2 months ago, which is within that list's
	//3 months, and it is among the 5 newest
	{
		id: "00000012",
		name: "Tupahtuma2",
		owner: "admin",
		description: "Mennään yhdessä Tupahtumapaikka2",
		place: "Tupahtuma2",
        maxParticipants: 100,
        price: 0,
        startDate: addToCurrentDate(0,2,0,0,0,0),
        endDate: addToCurrentDate(0,2,0,2,0,0),
        signupStarts: addToCurrentDate(0,0,-1,0,0,0),
        signupEnds: addToCurrentDate(0,1,25,0,0,0),
        createdAt: addToCurrentDate(0,-2,0,0,0,0),
        updatedAt: addToCurrentDate(0,-2,0,0,0,0),
        hideParticipantNames: false,
        forms: []
		// metaData: {},
	},
]

//Past events keep sign-ups open until 1 day after page load so the seeder can add participants
//(except Bali-excursio, whose sign-up hasn't opened)
export const menneetTapahtumat :Tapahtuma[] = [
	{
		id: "10101010",
		name: "Kesäafterit",
		owner: "admin",
		description: "mennään yhdessä kesään",
		place: "kesänummet",
		maxParticipants: 15,
		price: 0,
		startDate: addToCurrentDate(0, -1, -1, 0, 0, 0),
		endDate: addToCurrentDate(0, -1, -1, 2, 0, 0),
		signupStarts: addToCurrentDate(0, -1, -20, 0, 0, 0), 
		signupEnds: addToCurrentDate(0,0,1,0,0,0),
		createdAt: addToCurrentDate(0, -2, -10, 0, 0, 0),
		updatedAt: addToCurrentDate(0, -2, -10, 0, 0, 0),
		hideParticipantNames: false,
		forms: [],
		// metaData: {},
  	},
	//Sign-up opens tomorrow, so it has no participants in participantdata.ts
  	{
		id: "10101011",
		name: "Bali-excursio",
		owner: "admin",
		description: "Rannalle, jee jee",
		place: "Bali",
		maxParticipants: 69,
		price: 0,
		startDate: addToCurrentDate(0, -2, 0, 0, 0, 0),
		endDate: addToCurrentDate(0, -2, 0, 0, 0, 0),
		signupStarts: addToCurrentDate(0,0,1,0,0,0),
		signupEnds: addToCurrentDate(0,0,2,0,0,0),
		createdAt: addToCurrentDate(0, -3, -12, 0, 0, 0),
		updatedAt: addToCurrentDate(0, -3, -12, 0, 0, 0),
		hideParticipantNames: false,
		forms: [],
		// metaData: {},
  	},
  	{
		id: "10101012",
		name: "Virkistäytyminen",
		owner: "admin",
		description: "ulkopiirin ja sisäpiirin virkistäytymistoiminta",
		place: "joku kiva paikka",
		maxParticipants: 100,
		price: 0,
		startDate: addToCurrentDate(0, -3, 0, 0, 0, 4),
		endDate: addToCurrentDate(0, -3, 0, 0, 0, 7), //Drops out of "Menneet" 7 s after page load
		signupStarts: addToCurrentDate(0, -3, -4, 0, 0, 0),
		signupEnds: addToCurrentDate(0,0,1,0,0,0),
		createdAt: addToCurrentDate(0, -3, -11, 0, 0, 0),
		updatedAt: addToCurrentDate(0, -3, -11, 0, 0, 0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
  	}
 ]

export const kaikkitapahtumat = uusimmatTapahtumat.concat(tulevatTapahtumat, menneetTapahtumat)
  .map(event => ({
	...event,
	id: "",
  })
);
