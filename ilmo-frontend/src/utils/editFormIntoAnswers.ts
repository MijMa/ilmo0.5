import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";

//Funktio joka luo formstatesta participantstaten laisen rakenteen lähetystä varten
//Ottaa fieldsin tyyppipropertyt pois, poistaa otsikot ja pikkutekstit valuesista kokonaan ja asettaa 
// tuloksen answers listaan (joka voidaan myöhemmin asettaa participant -olioon)

//Eli siis otetaan fields formstatesta, poistetaan siitä otsikot ja pikkutekstit 
// mitä ei haluta lopulliseen answers olioon yms exeleihin, ja asetetaan fieldsiin valueihin alkuperäisen 
// participantstaten arvot.

//Mutta varsinainen kysymys kuuluu: Miksi me poistetaan juttuja formstatesta?
// -No, koska Ilmoittautuminen -sivu ottaa participantstatensa formstatesta
// joka pitää myöhemmin muuttaa oikeaksi participantstateksi (fetchdata funktio ilmoittautumissivulla)
    
const editFormIntoAnswers = (form: ilmoittautumislomake, participant: osallistuja): osallistuja => {
        //if form = falsy value, return empty participant object
        if (!form) return participant;
        const tempstate = window.structuredClone(form);
        const newParticipant = window.structuredClone(participant);

        const { fields } = tempstate; //Tässä heitetään kaikki muu pois paitsi fields
        const excludedTypes = ["header", "div"];

        //Poistetaan tyyppiproperty(ja muutakin) formin fieldsistä ja tallennetaan uusi rakenne
        const answers = Array.isArray(fields)
            ? fields
                .filter(field => !excludedTypes.includes(field.type))
                .map(({ type, ...restField }, index) => (console.log(index), {
                    ...restField,
                    //This throws an error when form (tempstate) has more fiels
                     //Than what participants has answers to
                        //In those cases, no signup happens
                    value: (participant.answers[index].value) ?? ""
                    //value: participant.answers.find(ans => ans.order === order)?.value ?? ""
                }))
            : [];
            
        newParticipant.answers = answers as osallistuja["answers"];
        
        return {
            ...newParticipant
        };
    }

export { editFormIntoAnswers };