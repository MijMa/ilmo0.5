import { osallistuja } from "src/types/participant-types";

//State object that represents event participant's signup data
const participant: osallistuja = {
    id: "",
    formId: "01",
    name: "Seppo Sähkömies",
    userEmail: "Sahkopostiosoite@sahkoposti.sahko",
    answers: [
        {
            order: 0,
            label: "Nimikentän label",
            value: "Seppo Sähkömies",
            subFields: []
        },
        {
            order: 1,
            label: "Sähköpostin kysymiskentän label",
            value: "Sahkopostiosoite@sahkoposti.sahko",
            subFields: []
        },
        {
            order: 2,
            label: "Syötekentän otsikkoteksti",
            value: "Säpsin ja sähkötän",
            subFields: []
        },
        {
            order: 3,
            label: "Ison syötekentän otsikkoteksti",
            value: "",
            subFields: [
                {
                    order: 0,
                    label: "asdardar",
                    value: "",
                    subFields: [],
                }
            ]
        },
        {
            order: 4,
            label: "Irtonaisen otsikon teksti",
            value: "Templatearvo jotta header näkyy",
            subFields: []
        },
        {
            order: 5,
            label: "Irtonaisen tekstielementin teksti",
            value: "Templatearvo jotta div näkyy",
            subFields: []
        },
        {
            order: 6,
            label: "Valintaruudun teksti",
            value: "Tiedän mikä on lomake",
            subFields: []
        },
        {
            order: 7,
            label: "Monivalinta-elementti",
            value: "Kolmosvalinta",
            subFields: []
        },
    ],
};

export default participant;
