import { ilmoittautumislomake } from "src/types/form-types";


//Used for storing and modifying the contents of the form document's fields per adminpage catergory
export const uusimmatTapahtumatForms :ilmoittautumislomake[] = [
    {
        id: "01",
        eventId: "00000001",
        participants: [],
        fields: [
            {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "Syötekentän otsikkoteksti",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
            {
                order: 3,
                label: "Ison syötekentän otsikkoteksti",
                type: "textarea",
                value: "",
                validators: [], 
                subFields: []
            },
            {
                order: 4,
                label: "Irtonaisen otsikon teksti",
                type: "header",
                value: "Templatearvo jotta header näkyy",
                validators: [], 
                subFields: []
            },
            {
                order: 5,
                label: "Irtonaisen tekstielementin teksti",
                type: "div",
                value: "Templatearvo jotta div näkyy",
                validators: [], 
                subFields: []
            },
            {
                order: 6,
                label: "Valintaruudun teksti",
                type: "checkbox",
                value: "Tiedän mikä on lomake",
                validators: [], 
                subFields: []
            },
            {
                order: 7,
                label: "Monivalinta-elementti",
                type: "radio",
                value: [
                    "ykkösvalinta",
                    "Kakkosvalinta",
                    "Kolmosvalinta"
                ],
                validators: [], 
                subFields: []
            },
        ],
    },
    {
        id: "02",
        eventId: "00000002",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäF2",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
    {
        id: "03",
        eventId: "00000003",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäF3",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
]

export const tulevatTapahtumatForms:ilmoittautumislomake[] = [
    {
        id: "01",
        eventId: "00000001",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "Syötekentän otsikkoteksti",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
            {
                order: 3,
                label: "Ison syötekentän otsikkoteksti",
                type: "textarea",
                value: "",
                validators: [], 
                subFields: []
            },
            {
                order: 4,
                label: "Irtonaisen otsikon teksti",
                type: "header",
                value: "Templatearvo jotta header näkyy",
                validators: [], 
                subFields: []
            },
            {
                order: 5,
                label: "Irtonaisen tekstielementin teksti",
                type: "div",
                value: "Templatearvo jotta div näkyy",
                validators: [], 
                subFields: []
            },
            {
                order: 6,
                label: "Valintaruudun teksti",
                type: "checkbox",
                value: "",
                validators: [], 
                subFields: []
            },
            {
                order: 7,
                label: "Monivalinta-elementti",
                type: "radio",
                value: [
                    "ykkösvalinta",
                    "Kakkosvalinta",
                    "Kolmosvalinta"
                ],
                validators: [], 
                subFields: []
            },
        ],
    },
    {
        id: "02",
        eventId: "00000002",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäF2",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
    {
        id: "12",
        eventId: "00000012",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "Typahtuma",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
    {
        id: "03",
        eventId: "00000003",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäYTP",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
]

export const menneetTapahtumatForms:ilmoittautumislomake[] = [
    {
        id: "10101010",
        eventId: "10101010",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäKesäafterit",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
    {
        id: "10101011",
        eventId: "10101011",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäBali-excursio",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
    {
        id: "10101012",
        eventId: "10101012",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimikentän label",
                type: "name",
                value: "Nimi",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sähköpostin kysymiskentän label",
                type: "email",
                value: "Sahkopostiosoite@sahkoposti.sahko",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: "VastauskenttäVirkistäytyminen",
                type: "input",
                value: "namehere",
                validators: [], 
                subFields: []
            },
        ]
    },
]


export const kaikkiLomakkeet = uusimmatTapahtumatForms
  .concat(tulevatTapahtumatForms, menneetTapahtumatForms)
  .map(form => ({
    ...form,
    id: "",
    eventId: "",
  })
);
