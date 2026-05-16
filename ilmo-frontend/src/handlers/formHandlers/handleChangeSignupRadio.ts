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
const handleChangeSignupRadio = ({e, state, setState, statePath}: handlechangeradioprops) => {
    const tempstate = window.structuredClone(state);
    const keys = statePath.split(".").concat("value");
        
    let obj = tempstate as any; //Here we circumvent having to type each key as key of osallistuja;
    
    //Loop runs if there are more than 1 key. Loop makes obj a subobject in object tree
    //NOTE, starts from the second key, first key is just for explicit path naming aka (state.firstkey)
    for (let i = 1; i < (keys.length - 1); i++) {
        obj = obj[String(keys[i])];
    }

    if (e.currentTarget.value === obj[String(keys[keys.length - 1])]) {
        obj[String(keys[keys.length - 1])] = [""];
        setState(tempstate)
        return;
    }
    obj[String(keys[keys.length - 1])] = [e.currentTarget.value];
    setState(tempstate)
}

export default handleChangeSignupRadio;