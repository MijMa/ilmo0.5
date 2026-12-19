import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";
import { getObjectByStatePath } from "../getObjectyByStatePath";
import { getValueByStatePath } from "../getValueByStatePath";

type processGroupedType = (
    value: string | boolean | number,
    groupedTo: string[],
    state: Osallistuja,
    statePath: string,
    //All of the form's fields, for finding input types
    formFields: Ilmoittautumislomake["fields"],
) => boolean;

//Finds the type of the form field a groupedTo style path points to, e.g. "state.fields.2.subFields.0"
//getObjectByStatePath is typed to return string[], so its result is cast to a field
const getFieldType = (formFields: Ilmoittautumislomake["fields"], fieldPath: string) => {
    const field = getObjectByStatePath({ fields: formFields }, fieldPath) as unknown;
    return (field as { type?: string } | undefined)?.type;
}

//Tells if a value counts as an answer: empty values and unchecked checkboxes ("false") don't
const isAnswered = (value: unknown, type: string | undefined) => {
    if (type === "checkbox" && value === "false") return false;
    return !!value; //not: null, "", undefined, 0
}

//Returns true if group already has a value
//Goes trough the values in groupedTo paths by replaceing the fields name with answers
//And than checks the list of values if there's any answered values, returning a boolean
export const processGrouped: processGroupedType = (value, groupedTo, state, statePath, formFields) => {
    //check if value is grouped at all (if groupedTo is falsy -> return)
    if (!groupedTo || groupedTo.length == 0) return false;
    //if the component calling this has a value, return
    const ownType = getFieldType(formFields, statePath.replace(".answers.", ".fields."));
    if (isAnswered(value, ownType)) return false;

    //Next we check if the fields within the group references have a value
    return groupedTo.some((path) => {
        if (!path.includes(".fields.")) {//Guard that throws if the path name 'fields' changes
            throw new Error(`Invalid group path: expected ".fields." in "${path}"`);
        }
        //Replace the groupedTo path with an equilevant participantstate path
        const osallistujaPath = path.replace(".fields.", ".answers.");
        if (osallistujaPath === statePath) return false; //own value was checked above
        return isAnswered(getValueByStatePath(state, osallistujaPath), getFieldType(formFields, path));
    });
}
