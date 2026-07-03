import { osallistuja } from "src/types/participant-types";

//State object that represents event participant's signup data
const participant: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sähkömies",
    userEmail: "Sahkopostiosoite@sahkoposti.sahko",
    hasAttended: false,
    answers: [
        {
            order: 0,
            value: ["Seppo Sähkömies"],
            subFields: []
        },
        {
            order: 1,
            value: ["Sahkopostiosoite@sahkoposti.sahko"],
            subFields: []
        },
        {
            order: 2,
            value: ["Säpsin ja sähkötän"],
            subFields: [
                {
                    order: 0,
                    value: [""],
                }
            ]
        },
        {
            order: 3,
            value: [""],
            subFields: []
        },
        {
            order: 4,
            value: [""],
            subFields: []
        },
        {
            order: 5,
            value: ["Kolmosvalinta"],
            subFields: []
        },
    ],
};

export default participant;
