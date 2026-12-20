import { ParticipantCreateTypes } from "../../validation/participant.schema.js";
import { FormBaseTypes } from "../../validation/form.schema.js";
import { answerValidators } from "../../validation/answer.schema.js";
import { AppError } from "../../util/errorHandler/errors.js";

// Checks a sign-up's answers against the form's fields: the same rules the sign-up page
// enforces, so they can't be skipped by sending a request directly.

// Field types that only show text: the sign-up page gives them no answer
const TEXT_ONLY_TYPES = ["header", "div"];
const ANSWERS_MISMATCH = "Vastaukset eivät vastaa lomaketta";

// Empty values and unchecked checkboxes ("false") are not answers
const isAnswered = (value: string, type: string) => {
  if (type === "checkbox" && value === "false") return false;
  return value !== "";
};

// Tells if the sign-up page shows a subfield, so its validators apply. Mirrors the frontend:
// an input field always shows its subfields, other fields only once they are answered, and
// an "opens" input subfield only shows once its parent is answered.
const isSubFieldShown = (
  parent: FormBaseTypes["fields"][0],
  parentValue: string,
  subField: FormBaseTypes["fields"][0]["subFields"][0],
) => {
  const parentAnswered = isAnswered(parentValue, parent.type);
  if (subField.opens && subField.type === "input") return parentAnswered;
  return parent.type === "input" || parentAnswered;
};

// Throws 400 if a value isn't possible for the input: a checkbox is "", "true" or "false",
// and a radio is "" or one of its options (label[0] is the question, the rest are options).
// Then runs the field's validators like the sign-up page does.
const assertValidAnswer = (
  input: { label: string | string[], type: string, validators: string[] },
  value: string,
) => {
  const title = Array.isArray(input.label) ? input.label[0] : input.label;
  if (input.type === "checkbox" && !["", "true", "false"].includes(value)) {
    throw new AppError(400, `Kenttä "${title}": ${ANSWERS_MISMATCH}`);
  }
  if (input.type === "radio" && Array.isArray(input.label)
    && value !== "" && !input.label.slice(1).includes(value)) {
    throw new AppError(400, `Kenttä "${title}": ${ANSWERS_MISMATCH}`);
  }
  // Unknown validator names are skipped; only admins can write them into a form
  for (const name of input.validators) {
    const result = answerValidators[name]?.safeParse(value);
    if (result && !result.success) {
      throw new AppError(400, `Kenttä "${title}": ${result.error.issues[0]?.message}`);
    }
  }
};

// Throws 400 unless the answers fit the form and pass its validators. The answer list skips
// headers and divs like the frontend's useFetchEventData: answers[i] is the i-th answerable field,
// with one subFields cell for each of that field's subfields.
export const assertAnswersMatchForm = (
  fields: FormBaseTypes["fields"],
  answers: ParticipantCreateTypes["answers"],
) => {
  const answerable = fields.filter((field) => !TEXT_ONLY_TYPES.includes(field.type));
  if (answers.length !== answerable.length) throw new AppError(400, ANSWERS_MISMATCH);

  answerable.forEach((field, i) => {
    const answer = answers[i]!; // lengths match, checked above
    if (answer.subFields.length !== field.subFields.length) {
      throw new AppError(400, ANSWERS_MISMATCH);
    }
    assertValidAnswer(field, answer.value);

    // Subfields: text-only ones have nothing to check, hidden ones aren't validated
    field.subFields.forEach((subField, j) => {
      if (TEXT_ONLY_TYPES.includes(subField.type)) return;
      if (!isSubFieldShown(field, answer.value, subField)) return;
      assertValidAnswer(subField, answer.subFields[j]!.value);
    });
  });
};

// Tells if the input a groupedTo path points to has an answer. Paths map like in the frontend's
// processGrouped: "state.fields.2" -> answers[2], "state.fields.2.subFields.0" -> its subFields[0].
// Empty values and unchecked checkboxes ("false") are not answers.
const hasGroupedAnswer = (
  fields: FormBaseTypes["fields"],
  answers: ParticipantCreateTypes["answers"],
  path: string,
) => {
  const match = /^state\.fields\.(\d+)(?:\.subFields\.(\d+))?$/.exec(path);
  if (!match) throw new Error(`Invalid group path: "${path}"`);
  const fieldIndex = Number(match[1]);
  const isSubField = match[2] !== undefined;
  const subFieldIndex = Number(match[2]);

  const field = fields[fieldIndex];
  const answer = answers[fieldIndex];
  const input = isSubField ? field?.subFields[subFieldIndex] : field;
  const value = isSubField ? answer?.subFields[subFieldIndex]?.value : answer?.value;

  if (input?.type === "checkbox" && value === "false") return false;
  return !!value;
};

// Throws 400 when more than one input of a group has an answer
export const assertOneAnswerPerGroup = (
  fields: FormBaseTypes["fields"],
  answers: ParticipantCreateTypes["answers"],
) => {
  // Every grouped field lists its whole group in groupedTo, so checking each field covers them all
  const allFields = fields.flatMap((field) => [field, ...field.subFields]);
  for (const { groupedTo } of allFields) {
    const answered = groupedTo.filter((path) => hasGroupedAnswer(fields, answers, path));
    if (answered.length > 1) {
      throw new AppError(400, 'Ryhmitetyistä kentistä voit vastata vain yhteen');
    }
  }
};
