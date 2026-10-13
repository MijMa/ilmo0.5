import { Ilmoittautumislomake } from "src/types/form-types";
import { reorderFields } from "../../utils/reorderFields";
import { useToggleAddSubfieldsStore } from "../../utils/stores/ToggleAddSubfields";

type RemoveSubfieldFromStateTypes = (
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
    statePath: string,
) => void;

//Poistaa formstatesta objekteja statepathin mukaisesti
//Käytetään formCreationin formin rakennetta luodessa
export const handleRemoveFieldFromState: RemoveSubfieldFromStateTypes = (
    state,
    setState,
    statePath
) => {

    const pathArr =  statePath.split(".");
    const deepcopy = window.structuredClone(state);

    let tempobj: Record<string, any> = deepcopy; 

    //Stop at the fields array point of the path
    for (let i = 1; i < pathArr.length - 1; i++) {
        tempobj = tempobj[String(pathArr[i])];
    }
    //Take field index from path array, remove the field at that index
    tempobj.splice(pathArr.slice(-1), 1);
    reorderFields(deepcopy.fields);
    useToggleAddSubfieldsStore.getState().enabled && useToggleAddSubfieldsStore.getState().toggle();

    setState(deepcopy);
}