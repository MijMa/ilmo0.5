import { ilmoittautumislomake } from "src/types/form-types";


//Used for storing and modifying the contents of the form document's fields
const form: ilmoittautumislomake = {
    id: "",
    eventId: "",
    fields: [
        {
            order: 0,
            label: ["Nimi"],
            type: "name",
            validators: ["required"],
            subFields: [
                
            ]
        },
        {
            order: 1,
            label: ["Sähköpostiosoite"],
            type: "email",
            validators: ["email"],
            subFields: [
                
            ]
        },
        {
            order: 2,
            label: ["input1"],
            type: "input",
            validators: [],
            subFields: [{
                order: 0,
                label: ["subinput1"],
                type: "input",
                validators: ["required"],
            }],
        },
        {
            order: 3,
            label: ["Ison syötekentän otsikko"],
            type: "textarea",
            validators: ["required"],
            subFields: [
                
            ]
        },
        {
            order: 4,
            label: ["Templatearvo jotta header näkyy"],
            type: "header",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 5,
            label: ["Templatearvo jotta div näkyy"],
            type: "div",
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 6,
            label: ["Tiedän mikä on lomake"],
            type: "checkbox",
            validators: ["checkboxrequired"],
            subFields: [
                
            ]
        },
        {
            order: 7,
            label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"],
            type: "radio",
            validators: ["required"],
            subFields: [
                
            ]
        },
    ],
    participants: [],
}

export default form;
