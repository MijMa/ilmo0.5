import { ilmoittautumislomake } from "src/types/form-types";

//Pöllitty crateParticipantObj, poistaa otsikot ja pikkutekstit mutta jättää orderin ja tyypin
//Käytetään CreateViewParticipant
//TODO DELETE unused after data structure overhaul that separated form into lables and participant into values
const removeFormTitles = (form: ilmoittautumislomake): ilmoittautumislomake => {
        //if form = falsy value, return empty participant object
        if (!form) return form;
        const tempform = window.structuredClone(form);

        const { fields } = tempform; //Tässä heitetään kaikki muu pois paitsi fields
        const excludedTypes = ["header", "div"];

        //Poistetaan tyyppiproperty ja otsikot formin fieldsistä ja luodaan uusi lista
        // nimellä answers johon asetetaan osallistujan arvot, muut formin propertyt saavat olla paikoillaan
        const newfields = Array.isArray(fields)
            ? fields
                .filter(field => !excludedTypes.includes(field.type))
            : [];
            
        tempform.fields = newfields;
        
        return tempform;
    }

export { removeFormTitles };