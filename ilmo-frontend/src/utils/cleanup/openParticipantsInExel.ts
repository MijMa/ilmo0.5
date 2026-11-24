import { Osallistuja } from "src/types/participant-types";
import { Ilmoittautumislomake } from "src/types/form-types";

//This entire file is llm code

type openParticipantsInExelType = (
    participants: Osallistuja[] | null | undefined,
    form: Ilmoittautumislomake,
    eventName: string,
) => void;

//Removes characters that are not allowed in file names (Windows is the strictest)
const sanitizeFileName = (name: string): string =>
    name.replace(/[\\/:*?"<>|\x00-\x1F]/g, "").trim().replace(/\s+/g, "_");

//Semicolon is the default list separator for Excel in Finnish (and most European) locales
const SEPARATOR = ";";

//Wraps a cell in quotes and escapes inner quotes so separators/newlines inside answers don't break rows
const escapeCell = (value: string | number | boolean | null | undefined): string => {
    const str = value === null || value === undefined ? "" : String(value);
    return `"${str.replace(/"/g, '""')}"`;
};

const labelToString = (label: string | string[] | undefined): string =>
    Array.isArray(label) ? label[0] : (label ?? "");

//Column key for an answer (sub === null) or one of its subFields
type Column = { order: number; sub: number | null; header: string };

//Builds the answer columns: one column per answer, followed by a column per subField of that answer.
//Uses form labels as headers when the form is given, and also adds any answers/subFields
//that only exist in participant data so nothing gets dropped
const buildColumns = (participants: Osallistuja[], form: Ilmoittautumislomake): Column[] => {
    //All columns get collected here. Key is "order.sub", e.g. "1.-" = answer 1, "1.0" = its first subField
    const keys = new Map<string, Column>();
    //Closure: writes into `keys` above. Only the first add of a key counts, so form labels win over fallbacks
    const addKey = (order: number, sub: number | null, header: string) => {
        const key = `${order}.${sub ?? "-"}`;
        if (!keys.has(key)) keys.set(key, { order, sub, header });
    };

    //1. Columns from the form, with the real field labels as headers
    form.fields.forEach((field) => {
        const fieldLabel = labelToString(field.label);
        addKey(field.order, null, fieldLabel);
        field.subFields.forEach((subField) => {
            addKey(field.order, subField.order, `${fieldLabel} - ${labelToString(subField.label)}`);
        });
    });
    //2. Safety net: answers with no matching form field (e.g. field removed later) get a "Kenttä N" column
    //   Answers that match a form field are skipped by addKey, so this adds nothing when form and answers match
    participants.forEach((participant) => {
        participant.answers.forEach((answer) => {
            addKey(answer.order, null, `Kenttä ${answer.order + 1}`);
            answer.subFields.forEach((subField) => {
                addKey(answer.order, subField.order, `Kenttä ${answer.order + 1}.${subField.order + 1}`);
            });
        });
    });

    //3. Read the collected columns out of the Map and sort by answer order,
    //   parent answer (sub null → -1) before its subFields
    return [...keys.values()].sort((a, b) =>
        a.order - b.order || (a.sub ?? -1) - (b.sub ?? -1)
    );
};

const getCellValue = (participant: Osallistuja, column: Column): string => {
    const answer = participant.answers.find((a) => a.order === column.order);
    if (!answer) return "";
    if (column.sub === null) return answer.value;
    return answer.subFields.find((s) => s.order === column.sub)?.value ?? "";
};

//Builds a CSV of the participants (one participant per row: name, email, attended, answers...)
//and downloads it so it opens in Excel
export const openParticipantsInExel: openParticipantsInExelType = (
    participants,
    form,
    eventName,
) => {
    const fileName = "osallistujat_" + sanitizeFileName(eventName);
    const list = participants ?? [];
    const columns = buildColumns(list, form);

    const headerRow = ["Osallistunut", ...columns.map((c) => c.header)];
    const rows = list.map((participant) => [
        participant.hasAttended ? "Kyllä" : "Ei",
        ...columns.map((column) => getCellValue(participant, column)),
    ]);

    const csv = [headerRow, ...rows]
        .map((row) => row.map(escapeCell).join(SEPARATOR))
        .join("\r\n");

    //BOM (﻿) makes Excel read the file as UTF-8 so ä/ö show up correctly
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${fileName}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
};
