# AGENTS.md

Ilmo: event sign-up tool for the student union Asteriski ry.
- `ilmo-frontend/`: React 19 + Vite SPA (public sign-up page, admin under `/admin`)
- `riski-ilmo-backend/`: Fastify 5 + Prisma 7 (Postgres) + SuperTokens API
- Root: Docker Compose and CI. nginx is a Compose service; until the next deploy is set up for it,
  production still runs a separate nginx.

## Ask first
- Changing a Dockerfile or `docker-compose.yml`
- Editing existing tests, adding, removing or upgrading dependencies.
- Running the app or its tests, opening ports, public web requests from this machine.
- Not needed for: type-checking and `agents/scripts/*`.
- The frontend dev server uses port 5173 only.
- Clean up running processes started during each task.
- A push to `master` deploys to production.

## Task router: read only what the task needs
| Task | Start with |
|---|---|
| Add or change an API endpoint | `.claude/skills/add-api-endpoint/SKILL.md` |
| Change form fields, answers or validators | `.claude/skills/change-form-fields/SKILL.md` |
| Change the database schema | `.claude/skills/change-database-schema/SKILL.md` |
| Add, change or place an env entry | `agents/docs/envs.md` |
| Run, restart or test something | `.claude/skills/run-and-verify/SKILL.md` |
| Implement several issues at once | `.claude/skills/implement-multiple-issues/SKILL.md` |
| CI, server or release | `agents/docs/deployment.md` |
| Understand a flow or a past decision | `agents/docs/architecture.md` |
| Find an endpoint and its callers | `agents/docs/code-map/routes.md` |
| Find a function or component | search `agents/docs/code-map/`, then open the file |

## Definition of done
1. Type-check each side you changed.
2. Offer to run the tests that `agents/docs/testing.md` lists for the change.
3. Docs are in sync: `node agents/scripts/check-docs.mjs`.
4. `review-changes` has run on code changes and its Important findings are fixed.

## Conventions
- **Folders:** prefer simple levels of abstraction that are easy for humans to follow. Keep each
  folder's list of items small and grouped by what belongs together. When editing the structure,
  suggest improvements that match current conventions of the TypeScript frameworks in use.
- **Language:** the domain language is Finnish. Use these words in page, route and type names:
  *ilmoittautuminen* = sign-up/registration, *tapahtuma* = event, *lomake* = form,
  *osallistuja* = participant, *kirjautuminen/kirjaudu* = login, *koti* = home,
  *käyttäjienhallinta* = user management.
- **Comments:**
  - If a function or component isn't easily understandable from its name alone, describe its
    purpose directly above its declaration.
  - Describe unusual or lengthy code inside a function (e.g. a `.map` inside a loop) before it.
    For a loop, put the comment before the loop.
  - A comment may follow code on the same line only if the whole line is at most 90 characters.
