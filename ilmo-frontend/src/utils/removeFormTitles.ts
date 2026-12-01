import { Ilmoittautumislomake } from "src/types/form-types";


type RemoveFormTitles = (
    form: Ilmoittautumislomake,
) => Ilmoittautumislomake


//Pöllitty crateParticipantObj, poistaa otsikot ja pikkutekstit mutta jättää orderin ja tyypin
//Käytetään CreateViewParticipant
// Ajatus, miksi tätä ei tällä hetkellä käytetä, on se että editoija katsoo vastauksia 
// kuin katsoisi itse kyselylomaketta
//  Otsikkojen poisto tekee lomakerakenteesta epävakaamman luettavan ja voi johtaa editointivirheisiin
const removeFormTitles: RemoveFormTitles = (form) => {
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