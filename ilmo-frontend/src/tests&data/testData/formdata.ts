import { Ilmoittautumislomake } from "src/types/form-types";


//Used for storing and modifying the contents of the form document's fields per adminpage catergory
export const uusimmatTapahtumatForms :Ilmoittautumislomake[] = [
    {
        id: "01",
        eventId: "00000001",
        participants: [],
        fields: [
            {
                order: 0,
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 3,
                label: "",
                type: "textarea",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 4,
                label: "Templatearvo jotta header näkyy",
                type: "header",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 5,
                label: "Templatearvo jotta div näkyy",
                type: "div",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 6,
                label: "Tiedän mikä on lomake",
                type: "checkbox",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 7,
                label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"],
                type: "radio",
                groupNumber: null,
                groupedTo: [],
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
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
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
            label: "Nimi",
            type: "name",
            groupNumber: null,
            groupedTo: [],
            validators: ["required"],
            subFields: []
          },
          {
            order: 1,
            label: "Sähköpostiosoite",
            type: "email",
            groupNumber: null,
            groupedTo: [],
            validators: ["email"],
            subFields: []
          },
          {
            order: 2,
            label: "Ykköskenttä ryhmässä 1",
            type: "input",
            groupNumber: 1,
            groupedTo: ["state.fields.2"],
            validators: [],
            subFields: [
              {
                order: 1,
                label: "2.1",
                type: "input",
                groupNumber: 2,
                groupedTo: ["state.fields.2.subFields.0"],
                validators: [],
                opens: false
              }
            ]
          },
          {
            order: 3,
            label: "Kakkoskenttä ryhmässä 1",
            type: "input",
            groupNumber: 1,
            groupedTo: ["state.fields.3"],
            validators: [],
            subFields: [
              {
                order: 1,
                label: "3.1",
                type: "input",
                groupNumber: 2,
                groupedTo: ["state.fields.3.subFields.0"],
                validators: [],
                opens: false
              }
            ]
          },
          {
            order: 4,
            label: "Kolmoskenttä ryhmässä 1",
            type: "input",
            groupNumber: 1,
            groupedTo: ["state.fields.4"],
            validators: [],
            subFields: [
              {
                order: 1,
                label: "4.1",
                type: "input",
                groupNumber: 2,
                groupedTo: ["state.fields.4.subFields.0"],
                validators: [],
                opens: false
              }
            ]
          }
        ],
    },
]

export const tulevatTapahtumatForms:Ilmoittautumislomake[] = [
    {
        id: "01",
        eventId: "00000001",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 3,
                label: "",
                type: "textarea",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 4,
                label: "Templatearvo jotta header näkyy",
                type: "header",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 5,
                label: "Templatearvo jotta div näkyy",
                type: "div",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 6,
                label: "",
                type: "checkbox",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
            {
                order: 7,
                label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"],
                type: "radio",
                groupNumber: null,
                groupedTo: [],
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
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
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
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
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
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
                validators: [], 
                subFields: []
            },
        ]
    },
]

export const menneetTapahtumatForms:Ilmoittautumislomake[] = [
    {
        id: "10101010",
        eventId: "10101010",
        participants: [],
        fields: [
                    {
                order: 0,
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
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
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: "Sahkopostiosoite",
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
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
                label: "Nimi",
                type: "name",
                groupNumber: null,
                groupedTo: [],
                validators: ["required"], 
                subFields: []
            },
            {
                order: 1,
                label: ["Sahkopostiosoite"],
                type: "email",
                groupNumber: null,
                groupedTo: [],
                validators: ["email"], 
                subFields: []
            },
            {
                order: 2,
                label: "namehere",
                type: "input",
                groupNumber: null,
                groupedTo: [],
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
