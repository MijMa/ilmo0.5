import { osallistuja } from "src/types/participant-types";

interface handlechangeradioprops {
    e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>;
    state: osallistuja;
    setState: React.Dispatch<React.SetStateAction<osallistuja>>,
    radioIndex?: string;
    statePath: string;
}
    
//Samanlainen kuten handleChangeState, mutta checkboxin labelien editointia varten
//Käytetään CreateViewParticipant
/** * Note, first property path key is irrelevant */
const handleChangeSignupRadio = ({e, state, setState, radioIndex, statePath}: handlechangeradioprops) => {
    
    const tempstate = window.structuredClone(state);
    const keys = statePath.split(".").concat("value");
    
    //Index (of a radio button label input) is NOT added since we're putting the value
        //Directly into participantstate
    //We're still leaving the code here in case I'm inspired to write a generic handler for
        //radio components
    //if (radioIndex) keys.push(radioIndex); 
    
    let obj = tempstate as any; //Here we circumvent having to type each key as key of osallistuja;
    
    //Loop runs if there are more than 1 key. Loop makes obj a subobject in object tree
    //NOTE, starts from the second key, first key is just for explicit path naming aka (state.firstkey)
    for (let i = 1; i < (keys.length - 1); i++) {
        obj = obj[String(keys[i])];
    }

    obj[String(keys[keys.length - 1])] = e.currentTarget.value;
    setState(tempstate)
}

export default handleChangeSignupRadio;