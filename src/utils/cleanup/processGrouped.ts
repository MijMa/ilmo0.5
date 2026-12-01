import { Osallistuja } from "src/types/participant-types";
import { getValueByStatePath } from "../getValueByStatePath";

type processGroupedType = (
    value: string | boolean | number,
    groupedTo: string[],
    state: Osallistuja,
    statePath: string,
) => boolean;

//Returns true if group already has a value
//Goes trough the values in groupedTo paths by replaceing the fields name with answers
//And than checks the list of values if there's any thruthy aka non empty values, returning a boolean
export const processGrouped: processGroupedType = (value, groupedTo, state, statePath) => {
    //check if value is grouped at all (if groupedTo is falsy -> return)
    if (!groupedTo || groupedTo.length == 0) return false;
    //if the component calling this has a value, return
    if (value != "") return false;

    //Next we check if the fields within the group references have a value
    const valuesInGroups = groupedTo.map((path) => {
        if (!path.includes(".fields.")) {//Guard that throws if the path name 'fields' changes
            throw new Error(`Invalid group path: expected ".fields." in "${path}"`);
        }
        //Replace the groupedTo path with an equilevant participantstate path
        const osallistujaPath = path.replace(".fields.", ".answers.");
        //all the found participant values get returned into the list
        if (osallistujaPath !== statePath) return getValueByStatePath(state, osallistujaPath)[0];
    })
    //if there's a non empty value in there aka not: null, "", undefined, 0
    if (valuesInGroups.some(item => item)) {
        return true;  //return true
    }

    return false; //default return
}