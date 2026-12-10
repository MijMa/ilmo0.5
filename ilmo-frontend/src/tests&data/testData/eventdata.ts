import { Tapahtuma } from "src/types/event-types";
import { addToCurrentDate } from "./testDateFunctions";

//Huomaa export const kaikkitapahtumat
//Kaikkitapahtumat käytetään createTestTableDatassa jota kutsutaan
//Kun testidataa seedataan backendiin/tietokantaan (Myös kaikkiLomakkeet, kaikkiosallistujat)
export const uusimmatTapahtumat :Tapahtuma[] = [
	{
		id: "00000001",
		name: "Tapahtuma",
		owner: "admin",
		description: "mennään yhdessä Tapahtumapaikalle",
		place: "Tapahtumapaikka",
		maxParticipants: 20,
		price: 0,
		startDate: addToCurrentDate(0,0,24,0,0,0),
		endDate: addToCurrentDate(0,0,24,1,0,0),
		signupStarts: addToCurrentDate(0,0,15,0,0,0),
		signupEnds: addToCurrentDate(0,0,23,0,0,0),
		createdAt: addToCurrentDate(0,0,0,0,0,0),
		updatedAt: addToCurrentDate(0,0,0,0,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
	},
	{
		id: "00000002",
		name: "Iso tapahtuma",
		owner: "admin",
		description: "Mennään yhdessä Tapahtumapaikka2",
		place: "Iso tapahtumapaikka",
		maxParticipants: 15,
		price: 0,
		startDate: addToCurrentDate(0,0,26,0,0,0),
		endDate: addToCurrentDate(0,0,26,1,0,0),
		signupStarts: addToCurrentDate(0,0,20,0,0,0),
		signupEnds: addToCurrentDate(0,0,25,0,0,0),
		createdAt: addToCurrentDate(0,0,0,1,0,0),
		updatedAt: addToCurrentDate(0,0,0,1,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
	},	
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
		signupStarts: addToCurrentDate(0,0,25,0,0,0),
		signupEnds: addToCurrentDate(0,0,30,0,0,0),
		createdAt: addToCurrentDate(0,0,0,2,0,0),
		updatedAt: addToCurrentDate(0,0,0,2,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
  	},
]

export const tulevatTapahtumat :Tapahtuma[] = [
	{
		id: "00000001",
		name: "Tapahtuma",
		owner: "admin",
		description: "mennään yhdessä Tapahtumapaikalle",
		place: "Tapahtumapaikka",
		maxParticipants: 20,
		price: 0,
		startDate: addToCurrentDate(0,2,0,0,0,0),
		endDate: addToCurrentDate(0,2,0,1,0,0),
		signupStarts: addToCurrentDate(0,1,25,0,0,0),
		signupEnds: addToCurrentDate(0,2,0,0,0,0),
		createdAt: addToCurrentDate(0,-2,0,0,0,0),
		updatedAt: addToCurrentDate(0,-2,0,0,0,0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
	},
	{
		id: "00000002",

		name: "Iso tapahtuma",
		owner: "admin",
		description: "Mennään yhdessä Tapahtumapaikka2",
		place: "Iso tapahtumapaikka",
        maxParticipants: 15,
        price: 0,
        startDate: addToCurrentDate(0,2,15,0,0,0),
        endDate: addToCurrentDate(0,2,15,5,0,0),
        signupStarts: addToCurrentDate(0,2,10,0,0,0), 
        signupEnds: addToCurrentDate(0,2,15,0,0,0),
        createdAt: addToCurrentDate(0,-2,0,0,0,0),
        updatedAt: addToCurrentDate(0,-2,0,0,0,0),
        hideParticipantNames: false,
        forms: []
		// metaData: {},
	},
	{
		id: "00000003",
		name: "ATK-YTP",
		owner: "admin",
		description: "yhteistoimintaa yhdessä",
		place: "joku kiva kaupunki",
        maxParticipants: 69,
        price: 0,
        startDate: addToCurrentDate(0,2,45,0,0,0),
        endDate: addToCurrentDate(0,2,45,2,0,0),
        signupStarts: addToCurrentDate(0,2,40,0,0,0),
        signupEnds: addToCurrentDate(0,2,45,0,0,0),
        createdAt: addToCurrentDate(0,-2,0,0,0,0),
        updatedAt: addToCurrentDate(0,-2,0,0,0,0),
        hideParticipantNames: false,
        forms: []
		// metaData: {},
  	},
	{
		id: "00000012",
		name: "Tupahtuma2",
		owner: "admin",
		description: "Mennään yhdessä Tupahtumapaikka2",
		place: "Tupahtuma2",
        maxParticipants: 100,
        price: 0,
        startDate: addToCurrentDate(0,3,30,0,0,0),
        endDate: addToCurrentDate(0,3,30,2,0,0),
        signupStarts: addToCurrentDate(0,3,25,0,0,0),
        signupEnds: addToCurrentDate(0,3,25,0,0,0),
        createdAt: addToCurrentDate(0,-2,0,0,0,0),
        updatedAt: addToCurrentDate(0,-2,0,0,0,0),
        hideParticipantNames: false,
        forms: []
		// metaData: {},
	},
]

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
		signupEnds: addToCurrentDate(0, -1, -1, 2, 0, 0),
		createdAt: addToCurrentDate(0, -2, -10, 0, 0, 0),
		updatedAt: addToCurrentDate(0, -2, -10, 0, 0, 0),
		hideParticipantNames: false,
		forms: [],
		// metaData: {},
  	},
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
		signupStarts: addToCurrentDate(0, -2, -6, 0, 0, 0),
		signupEnds: addToCurrentDate(0, -2, -5, 0, 0, 0),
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
		endDate: addToCurrentDate(0, -3, 0, 0, 0, 5),
		signupStarts: addToCurrentDate(0, -3, -4, 0, 0, 0),
		signupEnds: addToCurrentDate(0, -3, -3, 0, 0, 0),
		createdAt: addToCurrentDate(0, -3, -11, 0, 0, 0),
		updatedAt: addToCurrentDate(0, -3, -11, 0, 0, 0),
		hideParticipantNames: false,
		forms: []
		// metaData: {},
  	}
 ]

 export const tapahtumalistat = [
	uusimmatTapahtumat,
	tulevatTapahtumat,
	menneetTapahtumat
];

export const kaikkitapahtumat = uusimmatTapahtumat.concat(tulevatTapahtumat, menneetTapahtumat)
  .map(event => ({
	...event,
	id: "",
  })
);
