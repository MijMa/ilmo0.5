import { Ilmoittautumislomake } from "src/types/form-types";


//Used for storing and modifying the contents of the form document's fields
const form: Ilmoittautumislomake = {
    id: "",
    eventId: "",
    fields: [
        {
            order: 0,
            label: ["Nimi"],
            type: "name",
            groupNumber: null,
            groupedTo: [],
            validators: ["required"],
            subFields: [
                
            ]
        },
        {
            order: 1,
            label: ["Sähköpostiosoite"],
            type: "email",
            groupNumber: null,
            groupedTo: [],
            validators: ["email"],
            subFields: [
                
            ]
        },
        {
            order: 2,
            label: ["input1"],
            type: "input",
            groupNumber: null,
            groupedTo: [],
            validators: [],
            subFields: [{
                order: 0,
                label: ["subinput1"],
                type: "input",
                opens: true,
                groupNumber: null,
                groupedTo: [],
                validators: ["required"],
            }],
        },
        {
            order: 3,
            label: ["Ison syötekentän otsikko"],
            type: "textarea",
            groupNumber: null,
            groupedTo: [],
            validators: ["required"],
            subFields: [
                
            ]
        },
        {
            order: 4,
            label: ["Templatearvo jotta header näkyy"],
            type: "header",
            groupNumber: null,
            groupedTo: [],
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 5,
            label: ["Templatearvo jotta div näkyy"],
            type: "div",
            groupNumber: null,
            groupedTo: [],
            validators: [],
            subFields: [
                
            ]
        },
        {
            order: 6,
            label: ["Tiedän mikä on lomake"],
            type: "checkbox",
            groupNumber: null,
            groupedTo: [],
            validators: ["checkboxrequired"],
            subFields: [
                
            ]
        },
        {
            order: 7,
            label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"],
            type: "radio",
            groupNumber: null,
            groupedTo: [],
            validators: ["required"],
            subFields: [
                
            ]
        },
    ],
    participants: [],
}

export default form;
