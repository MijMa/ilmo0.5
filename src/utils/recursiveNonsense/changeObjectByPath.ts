
//LLM given draft, advance the obj tree without updating every object reference to a new one
//Creates and returns a new object which shares some(most) property references with the old one
//NOTE, starts from the second key, first key is just for explicit path naming aka (state.firstkey)
export function changeObjectByPath<T>(
    path: string,
    value: unknown,
    object: T,
): T {
    const keys = path.split(".").slice(1, path.length - 1);

    function update(current: any, index: number): any {
        const key = keys[index];

        if (index === keys.length - 1) {

            //if the last key is an array, insert to the key index of that array
            if (Array.isArray(current)) {
                const newArray = [...current];
                newArray[Number(key)] = value;
                return newArray;
            }
            return { //Final return
                ...current,
                [key]: value
            };
        }

        const updatedChild = update(current[key], index + 1);

        if (Array.isArray(current)) {
            const newArray = [...current];
            newArray[Number(key)] = updatedChild;
            return newArray;
        }

        return {
            ...current,
            [key]: updatedChild,
        };
    }
    return update(object, 0); //First call, starts from first property name of object (1)
}

// type ChangeObjectByPathType = (
//     path: string,
//     value: any,
//     object: Record<string, any>,
// ) => Record<string, any>;

// Generic handler for changing object values by statepath ,does not change original object
//More efficient paradigm might be trough react state structural sharing, for now state is small enough though
// export const changeObjectByPath: ChangeObjectByPathType = (path, value, object) => {

//         const clone = structuredClone(object);
//         const keys = path.split(".");

//         let obj = clone;

//         for (let i = 1; i < (keys.length - 1); i++) {
//             obj = obj[String(keys[i])];
//         };
        
//         obj[String(keys[keys.length - 1])] = value;
//         return clone;
// }


//This would be a similar function that modifies the original object and returns it
// function changeObjectByPath(object, path, value) {
//     const keys = path.split(".");

//     let current = object;

//     for (let i = 0; i < keys.length - 1; i++) {
//         current = current[keys[i]];
//     }

//     current[keys[keys.length - 1]] = value;

//     return object;
// }