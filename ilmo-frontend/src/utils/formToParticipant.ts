import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import { emptyParticipant } from "src/tests&data/participantobj";

//Funktio joka luo formstatesta participantstaten laisen rakenteen
// yksittäisen radioarvon tallennusta varten. Ottaa fields -rakenteen, uudelleennimeää sen,
//  ja asettaa sen tyhjään participant -olioon.
//Mahdollistaa myös uusien value -rakenteiden tallentamisen joidenka formaatti ei ole
// riippuvainen formstaten fields-values rakenteesta. Näin lähetettävä participant 
//  objekti voi erota value kohdan suhteen huomattavasti verrattuna formstateen, ilman 
//   etta CreateViewParticipant toiminta hajoaa

//UNUSED, TODO DELETE, plan to use this function's rewritten version for sending the event participant's
// signup data to backend, maybe delete?
const formtoEnrollmentform = (form: ilmoittautumislomake): osallistuja => {
    const tempstate = window.structuredClone(form);
    const { fields } = tempstate; //Tässä heitetään kaikki muu pois paitsi fields
    const answers = fields.map(({ type, ...rest }) => {

        //checking that checkbox values start with false, and rest are set to empty ""
        if (type === "checkbox" && rest.label !== "true" && rest.label !== "false") {
            rest.label = "false"
        } else {
            rest.label = "";
        }
        return rest
    });
    const newParticipants = window.structuredClone( emptyParticipant );
    //newParticipants.answers = answers as osallistuja["answers"]; //this should be a type error I think, type property is added

    return {
        ...newParticipants
    };
}

export { formtoEnrollmentform };