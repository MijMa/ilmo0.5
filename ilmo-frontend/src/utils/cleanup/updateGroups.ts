import { Ilmoittautumislomake } from "src/types/form-types";
import { changeObjectByPath } from "../recursiveNonsense/changeObjectByPath";
import { updatePathToSameGroups } from "../recursiveNonsense/updatePathToSameGroups";

type updateGroupsType = (
    groupnum: number | null,
    path: string,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
) => void;

//Adds group paths and group numbers to all similarly grouped fields after a 
// group button has is clicked
export const updateGroups: updateGroupsType = (
    groupnum,
    path,
    setState,
) => {    
    setState((prev) => {
        //changeObjectByPath modifies and returns an object so copying the state is necessary
        let clonedState = structuredClone(prev);
        let clonedGroupNum = groupnum;

        //Set next (after group button click) group number for the button visuals in createEditableFields
        if (groupnum === 3) {
            clonedGroupNum = null;
        } else {
            clonedGroupNum = (groupnum ?? 0) + 1;
        }
        const accumulatedpaths: string[] = (clonedGroupNum == null) ? [] : [path];
        clonedState = changeObjectByPath(path + ".groupNumber", clonedGroupNum, clonedState);
        //modifies accumulatedpaths and formobj, should only modify one entity, but gives clonedstate forward so it works
        updatePathToSameGroups(clonedGroupNum, accumulatedpaths, path, clonedState);
        clonedState = changeObjectByPath(path + ".groupedTo", accumulatedpaths, clonedState);
        return clonedState;
    });
}
