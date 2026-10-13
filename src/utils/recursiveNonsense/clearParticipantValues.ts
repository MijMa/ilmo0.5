import { Osallistuja } from "src/types/participant-types";
import { FlatOsallistuja } from "src/types/single-level-objects/FlatOsallistuja";

type ClearParticipantValuesType = (
    // traversalObject: keyof Osallistuja | keyof Osallistuja["answers"] | keyof Osallistuja["answers"][0] | keyof Osallistuja["answers"][0]["subFields"],
    traversalObject: Osallistuja,
) => Osallistuja;

export const clearParticipantValues: ClearParticipantValuesType = (obj) => {
    let result = obj as FlatOsallistuja;

    for (const [key, value] of Object.entries(obj)) {

        // Found a value array → replace its contents
        if (key === "value" && Array.isArray(value)) {
            if (result === obj) {
                result = { ...obj } as FlatOsallistuja;
            }

            result[key] = value.map(() => "");
            continue;
        }

        // Traverse nested objects/arrays
        if (value !== null && typeof value === "object") {
            const newValue = clearParticipantValues(value as any) as FlatOsallistuja;

            // Something inside this value changed
            if (newValue !== value as any) {
                //Puts a new shallow copy of the object into result
                //The new obj ref keeps the old references to objects
                //but changing primitives/first level objects does not modify the original
                if (result === obj) {
                    result = Array.isArray(obj)
                        ? [...obj] as any
                        : { ...obj };
                }

                //@ts-ignore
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