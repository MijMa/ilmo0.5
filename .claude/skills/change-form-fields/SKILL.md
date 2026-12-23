---
name: change-form-fields
description: Use when changing the sign-up form's fields, field types, subfields, groups, answers or validators, on the admin form builder or the public sign-up page.
---

# Change form fields, answers or validators

Read `.claude/rules/form-contract.md` first: both sides describe the same JSON, and nothing else
warns you when they differ. Find your case below and go through its list in order.

## New field type
1. Builder button: `ilmo-frontend/src/components/eventcreation/formLayoutCreation/addFields/AddFields.tsx`
2. Builder view, in `ilmo-frontend/src/components/eventcreation/formLayoutCreation/editFields/`:
   `CreateEditableFields.tsx`, and `inputGeneration/GenerateSubFields.tsx` for subfields. The input
   component goes into `inputGeneration/form/`; copy the closest existing type.
3. Sign-up page, in `ilmo-frontend/src/components/ilmoittautuminen/`: `CreateParticipantFields.tsx`,
   and `CreateSubfieldsParticipant.tsx` for subfields. The admin's participant view uses the same ones.
   The input component goes into `inputgeneration/`. If it's a new kind of HTML element, also allow it
   in `ilmo-frontend/src/handlers/formHandlers/3handleChangeParticipant.ts`.
4. Server check: `riski-ilmo-backend/src/routes/ilmoittautuminen/answerChecks.ts`
5. If it only shows text and takes no answer, its branch in `CreateParticipantFields.tsx` must lower
   `answersObjIndexIterable` like `header` does, or later fields get the wrong answer. Also add it to
   all three lists that skip `header` and `div`:
   - `ilmo-frontend/src/utils/hooks/useFetchEventData.ts`
   - `ilmo-frontend/src/utils/removeFormTitles.ts`
   - `riski-ilmo-backend/src/routes/ilmoittautuminen/answerChecks.ts`

## New property on a field or an answer
1. `ilmo-frontend/src/types/form-types.ts` and `riski-ilmo-backend/src/validation/form.schema.ts`, or
   `ilmo-frontend/src/types/participant-types.ts` and
   `riski-ilmo-backend/src/validation/participant.schema.ts`. Zod removes properties it doesn't know.
2. Where fields are created: `ilmo-frontend/src/components/eventcreation/formLayoutCreation/addFields/AddFields.tsx`.
   Where empty answers are created: `ilmo-frontend/src/utils/hooks/useFetchEventData.ts`.
3. Already saved forms don't have it: make it optional, or migrate the JSON.

## New or changed validator
1. `ilmo-frontend/src/validation/inputValidators.ts`
2. `riski-ilmo-backend/src/validation/answer.schema.ts`: same name, rule and message
3. The builder button that turns it on, in `CreateEditableFields.tsx`

## Always
- Update the starting form `ilmo-frontend/src/tests&data/initialFormState.ts` and both seed data copies:
  `ilmo-frontend/src/tests&data/testData/formdata.ts` and
  `riski-ilmo-backend/src/seed/testData/formdata.ts`, plus `participantdata.ts` next to each if answers
  change.
- Test with a header above the changed field, and with a subfield.
- Add cases to `riski-ilmo-backend/src/util/vitest/ilmoittautuminen.test.ts`.
- Then follow `.claude/skills/run-and-verify/SKILL.md`.
