import { osallistuja } from "src/types/participant-types";

//State object that represents event participant's signup data
const exampleParticipant1: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sähkömies",
    userEmail: "Sahkopostiosoite@sahkoposti.sahko",
    hasAttended: false,
    answers: [
        {
            order: 0,
            value: ["Seppo Sähkömies"],
            subFields: [],
        },
        {
            order: 1,
            value: ["Sahkopostiosoite@sahkoposti.sahko"],
            subFields: [],
        },
        {
            order: 2,
            value: ["Säpsin ja sähkötän"],
            subFields: [],
        },
    ],
};

const exampleParticipant2: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sihimies",
    userEmail: "Sahkopostiosoite@sihiposti.sihi",
    hasAttended: false,
    answers: [
        {
            order: 0,
            value: ["Seppo Sihimies"],
            subFields: [],
        },
        {
            order: 1,
            value: ["Sahkopostiosoite@sihiposti.sihi"],
            subFields: [],
        },
        {
            order: 2,
            value: ["Sumplin ja sihisen"],
            subFields: [],
        },
    ],
};

const exampleParticipant3: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Suhimies",
    userEmail: "Sahkopostiosoite@suhiposti.suhi",
    hasAttended: false,
    answers: [
        {
            order: 0,
            value: ["Seppo Suhimies"],
            subFields: [],
        },
        {
            order: 1,
            value: ["Sahkopostiosoite@suhiposti.suhi"],
            subFields: [],
        },
        {
            order: 2,
            value: ["Suhmuroin ja suhisen"],
            subFields: [],
        },
    ],
};

const exampleParticipant4: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sähkömies",
    userEmail: "Sahkopostiosoite@sahkoposti.sahko",
    hasAttended: false,
    answers: [
        {
            order: 0,
            value: ["Seppo Sähkömies"],
            subFields: [],
        },
        {
            order: 1,
            value: ["Sahkopostiosoite@sahkoposti.sahko"],
            subFields: [],
        },
        {
            order: 2,
            value: ["Säpsin ja sähkötän"],
            subFields: [],
        },
        {
            order: 3,
            value: ["paljon tekstiä plah plah plah plah plah lorem ipsum jne"],
            subFields: [],
        },
        {
            order: 4,
            value: ["Tiedän mikä on lomake"],
            subFields: [],
        },
        {
            order: 5,
            value: [""],
            subFields: [],
        },
    ],
};



export const kaikkiosallistujat = [exampleParticipant1]
  .concat(exampleParticipant2, exampleParticipant3, exampleParticipant4);

