export const updatePathToSameGroups = (
    targetNumber: number | null, //Group number to look for (previous +1)
    accumulatedpaths: string[], //this represents the target field's groupedTo property values
    pathString: string, //Path of the object that has the above group number
    formObject: any,
    // formState: Ilmoittautumislomake & Ilmoittautumislomake['fields'][0],
): void => {
    //making sure we only traverse objects / arrays of objects
    if (Array.isArray(formObject)) {
        for (const item of formObject) {
            updatePathToSameGroups(targetNumber, accumulatedpaths, pathString, item);
        }
        return;
    }
    if (formObject === null || typeof formObject !== "object") {
        return;
    }
    //If groupnumbers match, add the provided path to the current object's groupedTo list & later others' lists
    if (formObject.groupNumber === targetNumber && targetNumber != 0) { //making sure we're not adding to null(0) fields
        if (!formObject.groupedTo.includes(pathString)) {
            formObject.groupedTo.push(pathString); //note: modifies formobj and not acc

            for (const item of formObject.groupedTo.values()) {
                if (accumulatedpaths != null && !accumulatedpaths.includes(item)) {
                    accumulatedpaths.push(item);
                }
            }
        }
    }
    //If the object has this objects(the one in the provided path) last group, remove it
    //note the hardcoded 3 for a change to 0(null) -> deletion of previous group 3, also skip on targetnumber === 1(cuz there's no 0)
    if (formObject.groupNumber === (targetNumber === null ? 3 : (targetNumber - 1))) { 
        if (formObject.groupedTo.includes(pathString)) {
            //Note, we're deleting from the given object
            formObject.groupedTo.splice(formObject.groupedTo.indexOf(pathString), 1);
        }
    }
    //next iteration in the object tree
    for (const key in formObject) {
        updatePathToSameGroups(targetNumber, accumulatedpaths, pathString, formObject[key]);
    }
    
}
