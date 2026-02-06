import { ilmoittautumislomake } from "src/types/form-types";
import { reorderFields } from "../../utils/reorderFields";
import { useToggleAddSubfieldsStore } from "../../utils/stores/ToggleAddSubfields";

type RemoveSubfieldFromStateTypes = (
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    statePath: string,
) => void;

//Poistaa formstatesta objekteja statepathin mukaisesti
//Käytetään formCreationin formin rakennetta luodessa
export const handleRemoveFieldFromState: RemoveSubfieldFromStateTypes = (
    state,
    setState,
    statePath
) => {

    const pathList =  statePath.split(".");
    const deepcopy = window.structuredClone(state);

    let tempobj: Record<string, any> = deepcopy; 

    for (let i = 1; i < pathList.length - 1; i++) {
        tempobj = tempobj[String(pathList[i])];
    }
    
    tempobj.splice(pathList.slice(-1), 1);
    reorderFields(deepcopy.fields);
    useToggleAddSubfieldsStore.getState().enabled && useToggleAddSubfieldsStore.getState().toggle

    setState(deepcopy);

}