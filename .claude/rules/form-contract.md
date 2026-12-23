---
paths:
  - "ilmo-frontend/src/types/form-types.ts"
  - "ilmo-frontend/src/types/participant-types.ts"
  - "ilmo-frontend/src/validation/inputValidators.ts"
  - "ilmo-frontend/src/utils/cleanup/processGrouped.ts"
  - "ilmo-frontend/src/utils/hooks/useFetchEventData.ts"
  - "riski-ilmo-backend/src/validation/form.schema.ts"
  - "riski-ilmo-backend/src/validation/participant.schema.ts"
  - "riski-ilmo-backend/src/validation/answer.schema.ts"
  - "riski-ilmo-backend/src/routes/ilmoittautuminen/answerChecks.ts"
---

# Form contract

`Form.fields` and `Participant.answers` are JSON, so neither the database nor the compiler notices
when the two sides disagree. Change both sides together:

| Frontend | Backend |
|---|---|
| `ilmo-frontend/src/types/form-types.ts` | `riski-ilmo-backend/src/validation/form.schema.ts` |
| `ilmo-frontend/src/types/participant-types.ts` | `riski-ilmo-backend/src/validation/participant.schema.ts` |
| `ilmo-frontend/src/validation/inputValidators.ts` | `riski-ilmo-backend/src/validation/answer.schema.ts` |
| `ilmo-frontend/src/utils/cleanup/processGrouped.ts` | `riski-ilmo-backend/src/routes/ilmoittautuminen/answerChecks.ts` |

- Forms saved earlier keep their old shape, so new properties must be optional or migrated.
- `answers` skips `header` and `div` fields: `answers[i]` belongs to the i-th field that can be
  answered. After a header, a field's index is no longer its answer's index.
- Known gap: the group checks (`processGrouped`, `hasGroupedAnswer`), `handleCreateSignup`,
  `handleEditParticipants` and the CSV export (`openParticipantsInExel`) use the field's index anyway.
  Don't copy that.
- An answer is always a string. An unchecked checkbox is `"false"` and counts as no answer.
- For a radio field, `label[0]` is the question and the rest are its options.
