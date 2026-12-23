---
name: change-database-schema
description: Use when changing the Prisma schema or writing a migration, including adding, renaming or removing a field on an event, form or participant.
---

# Change the database schema

## Database
1. Edit `riski-ilmo-backend/prisma/schema.prisma`. Keep every `@@map`. A new required column needs a
   default, or existing rows make the migration fail.
2. Ask before running this; it needs the local database:
   `pnpm exec prisma migrate dev --name <name>` in `riski-ilmo-backend/`.
3. Read the created SQL. Prisma turns a rename or type change into "drop and add", which **deletes the
   data**. In that case create it with `--create-only` and write the SQL by hand so the data is copied.
4. Never edit a migration that is already committed. Add a new one.
5. `pnpm exec prisma generate`, then type-check the backend.

## Code that lists the fields by hand
The compiler doesn't point to all of these. For an event field, go through:

| Side | Files |
|---|---|
| Validation | `riski-ilmo-backend/src/validation/event.schema.ts`: the base, create and public schemas |
| Public data | `riski-ilmo-backend/src/routes/event/event.service.ts`: `publicEventSelect`. `riski-ilmo-backend/src/routes/event/eventRoutes.ts`: `GET /event/:id` sends every field it doesn't remove, so a private one must be removed there |
| Seed | `riski-ilmo-backend/src/seed/seedDatabase.ts`, and `eventdata.ts` and `testDataTypes.ts` in `riski-ilmo-backend/src/seed/testData/` |
| Test payloads | `riski-ilmo-backend/src/util/vitest/testPayloads.ts` (existing test code, so ask first) |
| Frontend type | `ilmo-frontend/src/types/event-types.ts` |
| Frontend defaults | `eventobj.ts`, `initialEventState.ts` and `testData/eventdata.ts` in `ilmo-frontend/src/tests&data/` |
| Admin form | `ilmo-frontend/src/components/eventcreation/eventCreationFields/EventCreationFields.tsx` |

For a participant field: `riski-ilmo-backend/src/validation/participant.schema.ts`,
`ilmo-frontend/src/types/participant-types.ts`, and both copies of `participantdata.ts`. If the public
must not set it, leave it out of `ParticipantCreate`.

For the JSON inside `fields` or `answers`, use `.claude/skills/change-form-fields/SKILL.md` instead.

## Finish
- Rebuild and restart the backend, then follow `.claude/skills/run-and-verify/SKILL.md`. Run all
  backend tests.
- Production applies the migration by itself on the next deploy.
