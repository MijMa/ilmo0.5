---
covers:
  - riski-ilmo-backend/prisma/schema.prisma
  - riski-ilmo-backend/src/auth/**
  - riski-ilmo-backend/src/routes/**
  - riski-ilmo-backend/src/util/**
  - ilmo-frontend/src/routes.tsx
  - ilmo-frontend/src/auth/**
  - ilmo-frontend/src/utils/hooks/useFetchEventData.ts
  - ilmo-frontend/src/utils/services/**
---

# Architecture

How the parts work together, and why. For "which file has X", search `agents/docs/code-map/`.

## Data model

`riski-ilmo-backend/prisma/schema.prisma`: `Event` 1→N `Form` 1→N `Participant`, with cascade
deletes going down.

- `Form.fields` is JSON: the sign-up form layout the admin builds. `Participant.answers` is JSON
  shaped by that layout. The rules for both are in `.claude/rules/form-contract.md`.
- The schema allows many forms per event, but the code assumes one: the frontend reads `forms[0]`.
- Admin accounts live in SuperTokens. The Prisma `User` model isn't used by any code.

## Flows

**Opening the sign-up page** (`/ilmoittautuminen/:formId`)
1. `ilmo-frontend/src/utils/hooks/useFetchEventData.ts` loads the event, form, counts and names in
   parallel. The id is always the **form** id, also in `GET /event/:id`.
2. It builds empty answers from the form's fields and opens the participant count stream.
3. While the sign-up window is closed, the form request answers 403 with the reason and no fields.

**Signing up** (`POST /form/:id/signup`)
1. `riski-ilmo-backend/src/routes/ilmoittautuminen/ilmoittautuminen.service.ts` checks the sign-up
   window, the answers and the remaining room, then saves, all in one `Serializable` transaction.
2. After the commit it broadcasts the new counts and sends the confirmation email.
3. If the email fails, the reply is 502 but the participant stays saved.

**Live participant counts** (`GET /participantcountstream/:id`, server-sent events)
- `riski-ilmo-backend/src/routes/participant/streams.ts` keeps the open connections in memory, so
  this works with one backend process only.
- Only a sign-up broadcasts. Deleting a participant or editing an event doesn't.

**Changing max participants or deleting a participant**
- Both run in a `Serializable` transaction, like sign-up, so their counts can't clash.
- People who move between the quota and the reserve list, or are removed, get an email after the
  commit. Lowering the max removes everyone who no longer fits in the reserve list.

**Admin login**
- `ilmo-frontend/src/AdminEntry.tsx` starts SuperTokens for everything under `/admin`.
  `ilmo-frontend/src/auth/RequireSession.tsx` guards every `/admin` route except `/admin/kirjaudu`.
- The first admin (superadmin) is created from `ADMIN_EMAIL`/`ADMIN_PASSWORD` when the server
  starts. Only the superadmin can add admins; SuperTokens' own sign-up endpoint is disabled.

## Errors

- Throw `new AppError(status, message)`. The central handler in
  `riski-ilmo-backend/src/util/errorHandler/errorHandler.ts` builds the reply, and turns a
  `ZodError` into a 400.
- `riski-ilmo-backend/src/util/errorHandler/ilmoittautuminenErrors.ts` has a `PUBLIC_ROUTES` list.
  Those routes hide internal details: P2025 becomes 404, P2034 (transaction conflict) 409, and
  unknown errors a generic 500. Add new sign-up page routes to the list.
- The sign-up page shows the backend's own text, except for 404 and 500
  (`ilmo-frontend/src/utils/mapNetworkError.ts`). Write those messages in Finnish.

## Decisions

**Reserve list (varasija)**
- `Participant.order` is 1…N per form. Sign-up uses count + 1, and a delete closes the gap.
  Everyone past `maxParticipants` is a reserve.
- `Event.maxReserveParticipants` is half of the max, rounded up. `null` means no reserve list. The
  backend calculates it; the value the client sends only switches it on or off.
- Tried and dropped, don't bring back unless asked: ordering by `createdAt`, lists of ids on
  `Event`, and a second Form→Participant relation.

**Table names:** keep the `@@map` names. Without them Prisma drops and recreates the tables.

**Seed data exists twice:** `riski-ilmo-backend/src/seed/testData/` fills the database, and
`ilmo-frontend/src/tests&data/testData/` is used without a backend (`localdev`). Keep the data
identical and written out by hand, without helper-built objects.
