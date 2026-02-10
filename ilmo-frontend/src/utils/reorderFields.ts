import { ilmoittautumislomake } from "src/types/form-types"

type ReorderFieldsTypes = (
    fields: ilmoittautumislomake["fields"],
) => void

export const reorderFields: ReorderFieldsTypes = (fields) => {
    const tempfields = window.structuredClone(fields);
    for (let i = 0; fields.length > i; i++) {
        fields[i].order = i;
    }
    return tempfields;
}