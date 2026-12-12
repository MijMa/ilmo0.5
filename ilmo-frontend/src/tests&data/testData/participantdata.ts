import { Osallistuja } from "src/types/participant-types";
import { addToCurrentDate } from "./testDateFunctions";

//TEST DATA ONLY. This file is a plain blob of made-up sign-ups for the seed button
//(createTestTabledata.ts), which is the only thing that uses it. It holds no app logic.
//
//- Three participants per form in formdata.ts, except none for Bali-excursio (10101011).
//  formId is the form's test id there: the seeder uses it to find each form's participants,
//  and the backend replaces it with the real form id.
//- Each participant has one answer per field, leaving out headers and divs, plus one answer
//  per sub-field. Checkboxes answer "true"/"false" and radios answer an option's text,
//  like the sign-up page does.
//- Free-text answers end in the form id so a seeded answer can be traced back to its form.
//- Past events' participants have a createdAt inside their event's sign-up window.
//  The seed button can't send it: the backend sets sign-up times itself.
export const kaikkiosallistujat: Osallistuja[] = [

    // --- Form 01, Iso tapahtuma: name, email, input, textarea, (header, div), checkbox, radio ---
    {
        id: "",
        formId: "01",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 01", subFields: [] },
            { order: 3, value: "paljon tekstiä plah plah plah plah plah lorem ipsum jne 01", subFields: [] },
            { order: 4, value: "true", subFields: [] },
            { order: 5, value: "ykkösvalinta", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "01",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 01", subFields: [] },
            { order: 3, value: "paljon tekstiä plah plah plah plah plah lorem ipsum jne 01", subFields: [] },
            { order: 4, value: "false", subFields: [] },
            { order: 5, value: "Kakkosvalinta", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "01",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 01", subFields: [] },
            { order: 3, value: "paljon tekstiä plah plah plah plah plah lorem ipsum jne 01", subFields: [] },
            { order: 4, value: "true", subFields: [] },
            { order: 5, value: "Kolmosvalinta", subFields: [] },
        ],
    },

    // --- Form 02, Pikkutapahtuma: name, email, input ---
    {
        id: "",
        formId: "02",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 02", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "02",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 02", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "02",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 02", subFields: [] },
        ],
    },

    // --- Form 03, Groups&OpensTesti: name, email, three grouped inputs with one sub-field each ---
    {
        id: "",
        formId: "03",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 03, kenttä 2", subFields: [
                { order: 0, value: "Säpsin ja sähkötän 03, kenttä 2.1" },
            ] },
            { order: 3, value: "Säpsin ja sähkötän 03, kenttä 3", subFields: [
                { order: 0, value: "Säpsin ja sähkötän 03, kenttä 3.1" },
            ] },
            { order: 4, value: "Säpsin ja sähkötän 03, kenttä 4", subFields: [
                { order: 0, value: "Säpsin ja sähkötän 03, kenttä 4.1" },
            ] },
        ],
    },
    {
        id: "",
        formId: "03",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 03, kenttä 2", subFields: [
                { order: 0, value: "Sumplin ja sihisen 03, kenttä 2.1" },
            ] },
            { order: 3, value: "Sumplin ja sihisen 03, kenttä 3", subFields: [
                { order: 0, value: "Sumplin ja sihisen 03, kenttä 3.1" },
            ] },
            { order: 4, value: "Sumplin ja sihisen 03, kenttä 4", subFields: [
                { order: 0, value: "Sumplin ja sihisen 03, kenttä 4.1" },
            ] },
        ],
    },
    {
        id: "",
        formId: "03",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 03, kenttä 2", subFields: [
                { order: 0, value: "Suhmuroin ja suhisen 03, kenttä 2.1" },
            ] },
            { order: 3, value: "Suhmuroin ja suhisen 03, kenttä 3", subFields: [
                { order: 0, value: "Suhmuroin ja suhisen 03, kenttä 3.1" },
            ] },
            { order: 4, value: "Suhmuroin ja suhisen 03, kenttä 4", subFields: [
                { order: 0, value: "Suhmuroin ja suhisen 03, kenttä 4.1" },
            ] },
        ],
    },

    // --- Form 06, ATK-YTP: name, email, input ---
    {
        id: "",
        formId: "06",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 06", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "06",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 06", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "06",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 06", subFields: [] },
        ],
    },

    // --- Form 12, Tupahtuma2: name, email, input ---
    {
        id: "",
        formId: "12",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 12", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "12",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 12", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "12",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 12", subFields: [] },
        ],
    },

    // --- Form 10101011, Bali-excursio: no participants, its sign-up hasn't opened yet ---

    // --- Form 10101010, Kesäafterit: name, email, input ---
    {
        id: "",
        formId: "10101010",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        createdAt: addToCurrentDate(0, -2, -2, 0, 0, 0),
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 10101010", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "10101010",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        createdAt: addToCurrentDate(0, -2, 1, 0, 0, 0),
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 10101010", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "10101010",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        createdAt: addToCurrentDate(0, -2, 6, 0, 0, 0),
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 10101010", subFields: [] },
        ],
    },

    // --- Form 10101012, Virkistäytyminen: name, email, input ---
    {
        id: "",
        formId: "10101012",
        name: "Seppo Sähkömies",
        userEmail: "Sahkopostiosoite@sahkoposti.sahko",
        hasAttended: false,
        createdAt: addToCurrentDate(0, -2, -17, 0, 0, 0),
        answers: [
            { order: 0, value: "Seppo Sähkömies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
            { order: 2, value: "Säpsin ja sähkötän 10101012", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "10101012",
        name: "Seppo Sihimies",
        userEmail: "Sahkopostiosoite@sihiposti.sihi",
        hasAttended: false,
        createdAt: addToCurrentDate(0, -2, -12, 0, 0, 0),
        answers: [
            { order: 0, value: "Seppo Sihimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
            { order: 2, value: "Sumplin ja sihisen 10101012", subFields: [] },
        ],
    },
    {
        id: "",
        formId: "10101012",
        name: "Seppo Suhimies",
        userEmail: "Sahkopostiosoite@suhiposti.suhi",
        hasAttended: false,
        createdAt: addToCurrentDate(0, -2, -6, 0, 0, 0),
        answers: [
            { order: 0, value: "Seppo Suhimies", subFields: [] },
            { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
            { order: 2, value: "Suhmuroin ja suhisen 10101012", subFields: [] },
        ],
    },
];
