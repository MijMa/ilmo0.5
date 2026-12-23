# Review checklist

## Severity
- **Important:** fix before finishing. A bug, a security problem, lost data, or a broken rule from
  "Always check".
- **Nit:** minor. At most 5 per review.
- **Pre-existing:** a real bug that was there before the change. Report it, don't fix it.

Report only what you can explain with a concrete case: this input or state gives this wrong result.

## Always check

**Access and data**
- A new or changed route without `verifySession()` that isn't meant to be public. Compare with
  `agents/docs/code-map/routes.md`.
- A public reply that includes emails, answers, the event owner, or names while
  `hideParticipantNames` is on.
- Input used without a Zod schema, or a public schema that lets the sender set `hasAttended`, `order`
  or `createdAt`.

**Sign-up and queue**
- A participant count or `order` read or written outside a `Serializable` transaction. Orders must
  stay 1…N per form.
- An email or a broadcast sent before the transaction has committed.
- A promise without `await` or a catch: in the backend, its error stops the whole server.

**Form contract** (`.claude/rules/form-contract.md`)
- A field, answer or validator changed on one side only.
- A field's index used as an answer's index. They differ after a `header` or `div`.
- Code that breaks on forms or answers saved before the change.

**Database**
- A migration that deletes data, edits an already committed migration, or a removed `@@map`.
- A new event or participant field missing from a place listed in
  `.claude/skills/change-database-schema/SKILL.md`.

**Tests and docs**
- An existing test changed, skipped or weakened without the user's approval.
- New backend behavior without a test.
- A sentence in the docs that the change made untrue. Check the files in `agents/docs/` whose `covers:`
  list includes a changed file.

**Project rules**
- The comment, naming and folder conventions in `AGENTS.md` (nit).

## Skip
- Formatting, and style preferences that aren't written down in this repo.
- `agents/docs/code-map/`, lock files and generated code.
- The unused variables that `agents/docs/testing.md` describes.
- The open items in "Before the first real production use" in `agents/docs/deployment.md`.
