import { Osallistuja } from "src/types/participant-types";

//Any level of a participant while it's walked through: the participant itself,
//its answers/subFields arrays, or a single answer. Indexed by key, so arrays fit too.
type Traversable = Record<string, unknown>;

type ClearParticipantValuesType = (
    traversalObject: Osallistuja,
) => Osallistuja;

//Returns a copy of the participant with every "value" emptied, at any depth.
//Only the levels that change are copied; untouched objects keep their references.
export const clearParticipantValues: ClearParticipantValuesType = (participant) => {
    return clearLevel(participant as unknown as Traversable) as unknown as Osallistuja;
};

const clearLevel = (obj: Traversable): Traversable => {
    let result = obj;

    for (const [key, value] of Object.entries(obj)) {

        // Found a value → replace its contents
        if (key === "value") {
            if (result === obj) {
                result = { ...obj };
            }

            result[key] = "";
            continue;
        }

        // Traverse nested objects/arrays
        if (value !== null && typeof value === "object") {
            const newValue = clearLevel(value as Traversable);

            // Something inside this value changed
            if (newValue !== value) {
                //Puts a new shallow copy of the object into result
                //The new obj ref keeps the old references to objects
                //but changing primitives/first level objects does not modify the original
                if (result === obj) {
                    result = Array.isArray(obj)
                        ? [...obj] as unknown as Traversable
                        : { ...obj };
                }

                result[key] = newValue;
            }
        }
    }

    return result;
};

// const clearParticipantValues: ClearParticipantValuesType = (traversalObject) => {
    
//     //If current level of obj has value: string[], replace every cell of its array
//     if (Array.isArray(traversalObject.value)) {
//         return {
//             ...traversalObject,
//             value: traversalObject.value.map(() => "")
//         };
//     }

//     //If we did not find value array, continue to snoop into other arrays of traversalObj
//     for (const [keyName, value] of Object.entries(traversalObject)) {
//         if (Array.isArray(value)) {
//             return {
//                 ...traversalObject,
//                 [keyName]: clearParticipantValues(value as any)
//             }
//         }
//     }

// }