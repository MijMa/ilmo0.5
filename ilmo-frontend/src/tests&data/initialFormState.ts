import { ilmoittautumislomake } from "src/types/form-types";


//Used for storing and modifying the contents of the form document's fields
const form: ilmoittautumislomake = {
    id: "",
    eventId: "",
    fields: [
        {
            order: 0,
            label: "Nimikentän otsikko",
            type: "name",
            value: "Nimi",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 1,
            label: "Sähköpostin kysymiskentän otsikko",
            type: "email",
            value: "Sähköpostiosoite",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 2,
            label: "Syötekentän otsikkoteksti",
            type: "input",
            value: "namehere",
            validators: [],
            subFields: [{
                order: 0,
                label: "Subfield-lisakentta AAAAA",
                type: "input",
                value: "namehere",
                validators: [],
                subFields: [],
            }],
        },
        {
            order: 3,
            label: "Ison syötekentän otsikkoteksti",
            type: "textarea",
            value: "",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 4,
            label: "Irtonaisen otsikon teksti",
            type: "header",
            value: "Templatearvo jotta header näkyy",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 5,
            label: "Irtonaisen tekstielementin teksti",
            type: "div",
            value: "Templatearvo jotta div näkyy",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 6,
            label: "Valintaruudun teksti",
            type: "checkbox",
            value: "Tiedän mikä on lomake",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 7,
            label: "Monivalinnan otsikko",
            type: "radio",
            value: [
                "ykkösvalinta",
                "Kakkosvalinta",
                "Kolmosvalinta"
            ],
            validators: [],
            subFields: [
                
            ]
        },
    ],
    participants: [],
}

export default form;
