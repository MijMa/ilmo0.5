import { osallistuja } from "src/types/participant-types";

//State object that represents event participant's signup data
const exampleParticipant1: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sähkömies",
    userEmail: "Sahkopostiosoite@sahkoposti.sahko",
    answers: [
        {
            order: 0,
            label: "Nimikentän label",
            value: "Seppo Sähkömies",
            subFields: [],
        },
        {
            order: 1,
            label: "Sähköpostin kysymiskentän label",
            value: "Sahkopostiosoite@sahkoposti.sahko",
            subFields: [],
        },
        {
            order: 2,
            label: "Syötekentän otsikkoteksti",
            value: "Säpsin ja sähkötän",
            subFields: [],
        },
    ],
};

const exampleParticipant2: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sihimies",
    userEmail: "Sahkopostiosoite@sihiposti.sihi",
    answers: [
        {
            order: 0,
            label: "Nimikentän label",
            value: "Seppo Sihimies",
            subFields: [],
        },
        {
            order: 1,
            label: "Sähköpostin kysymiskentän label",
            value: "Sahkopostiosoite@sihiposti.sihi",
            subFields: [],
        },
        {
            order: 2,
            label: "Syötekentän otsikkoteksti",
            value: "Sumplin ja sihisen",
            subFields: [],
        },
    ],
};

const exampleParticipant3: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Suhimies",
    userEmail: "Sahkopostiosoite@suhiposti.suhi",
    answers: [
        {
            order: 0,
            label: "Nimikentän label",
            value: "Seppo Suhimies",
            subFields: [],
        },
        {
            order: 1,
            label: "Sähköpostin kysymiskentän label",
            value: "Sahkopostiosoite@suhiposti.suhi",
            subFields: [],
        },
        {
            order: 2,
            label: "Syötekentän otsikkoteksti",
            value: "Suhmuroin ja suhisen",
            subFields: [],
        },
    ],
};

const exampleParticipant4: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sähkömies",
    userEmail: "Sahkopostiosoite@sahkoposti.sahko",
    answers: [
        {
            order: 0,
            label: "Nimikentän label",
            value: "Seppo Sähkömies",
            subFields: [],
        },
        {
            order: 1,
            label: "Sähköpostin kysymiskentän label",
            value: "Sahkopostiosoite@sahkoposti.sahko",
            subFields: [],
        },
        {
            order: 2,
            label: "Syötekentän otsikkoteksti",
            value: "Säpsin ja sähkötän",
            subFields: [],
        },
        {
            order: 3,
            label: "Ison syötekentän otsikkoteksti",
            value: "paljon tekstiä plah plah plah plah plah lorem ipsum jne",
            subFields: [],
        },
        {
            order: 4,
            label: "Irtonaisen otsikon teksti",
            value: "Templatearvo jotta header näkyy",
            subFields: [],
        },
        {
            order: 5,
            label: "Irtonaisen tekstielementin teksti",
            value: "Templatearvo jotta div näkyy",
            subFields: [],
        },
        {
            order: 6,
            label: "Valintaruudun teksti",
            value: "TIedän mikä on lomake",
            subFields: [],
        },
        {
            order: 7,
            label: "Monivalinta-elementti",
            value: "",
            subFields: [],
        },
    ],
};



export const kaikkiosallistujat = [exampleParticipant1]
  .concat(exampleParticipant2, exampleParticipant3, exampleParticipant4);

