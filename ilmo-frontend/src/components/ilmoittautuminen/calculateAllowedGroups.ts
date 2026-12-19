import { Ilmoittautumislomake } from "src/types/form-types";
import { Osallistuja } from "src/types/participant-types";
import { processGrouped } from "src/utils/cleanup/processGrouped";
import { getValueByStatePath } from "src/utils/getValueByStatePath";

type calculateAllowedGroupsType = (
    collectedGroupBools: Map<object, boolean>,
    participantState: Osallistuja,
    kentatArr: Ilmoittautumislomake["fields"] | Ilmoittautumislomake["fields"][0]["subFields"],
    ObjectListPath: string, //Tää annetaan jos pitää check subfieldei
    formFields: Ilmoittautumislomake["fields"], //groupedTo paths point to these
) => void;

//Modifies the given collectedGroupBools map variable for disabling/enabling 
// grouped inputs upon user input
export const calculateAllowedGroups: calculateAllowedGroupsType = (
    collectedGroupBools,
    participantState, 
    kentatArr, 
    ObjectListPath,
    formFields,
) => {
    //For each field object that has a group
    for (const [formIndex, fieldObj] of kentatArr.entries()) {
        if (fieldObj.groupedTo.length == 0) continue; //don't loop non-grouped

        //And check all the groupedto references of that object
        const isFieldGroupFull = processGrouped(
            getValueByStatePath(participantState, ObjectListPath + formIndex),
            fieldObj.groupedTo,
            participantState,
            ObjectListPath + formIndex,
            formFields,
        );

        collectedGroupBools.set(fieldObj, isFieldGroupFull);

        //If there are subfields on the field, go againe, this function calls itself
        if ("subFields" in fieldObj && fieldObj.subFields.length > 0) {
            calculateAllowedGroups(
                collectedGroupBools,
                participantState,
                fieldObj.subFields,
                ObjectListPath + formIndex + ".subFields.",
                formFields,
            )
        }

    };
}