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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
                validators: [], 
                subFields: []
            },
            {
                order: 3,
                label: [""],
                type: "textarea",
                validators: [], 
                subFields: []
            },
            {
                order: 4,
                label: ["Templatearvo jotta header näkyy"],
                type: "header",
                validators: [], 
                subFields: []
            },
            {
                order: 5,
                label: ["Templatearvo jotta div näkyy"],
                type: "div",
                validators: [], 
                subFields: []
            },
            {
                order: 6,
                label: ["Tiedän mikä on lomake"],
                type: "checkbox",
                validators: [], 
                subFields: []
            },
            {
                order: 7,
                label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"],
                type: "radio",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
                validators: [], 
                subFields: []
            },
            {
                order: 3,
                label: [""],
                type: "textarea",
                validators: [], 
                subFields: []
            },
            {
                order: 4,
                label: ["Templatearvo jotta header näkyy"],
                type: "header",
                validators: [], 
                subFields: []
            },
            {
                order: 5,
                label: ["Templatearvo jotta div näkyy"],
                type: "div",
                validators: [], 
                subFields: []
            },
            {
                order: 6,
                label: [""],
                type: "checkbox",
                validators: [], 
                subFields: []
            },
            {
                order: 7,
                label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"],
                type: "radio",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
                label: ["Nimi"],
                type: "name",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite@sahkoposti.sahko"],
                type: "email",
                validators: ["required"], 
                subFields: []
            },
            {
                order: 2,
                label: ["namehere"],
                type: "input",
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
