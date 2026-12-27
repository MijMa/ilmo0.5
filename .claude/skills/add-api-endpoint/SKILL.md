---
name: add-api-endpoint
description: Use when adding, changing or removing a backend API endpoint, or the frontend request that calls it.
---

# Add or change an API endpoint

First look at `agents/docs/code-map/routes.md`: does the endpoint exist already, and who calls it?

## Backend, in this order
1. **Schema:** `riski-ilmo-backend/src/validation/<resource>.schema.ts`. Build on the existing base
   schema with `pick`, `omit` or `partial`.
2. **Service:** `riski-ilmo-backend/src/routes/<resource>/<resource>.service.ts` does the Prisma
   calls and throws `AppError`.
3. **Route:** `riski-ilmo-backend/src/routes/<resource>/<resource>Routes.ts` parses the input and
   calls the service with `await`. Without `await`, an error stops the whole server.
4. **Login:** add `{ preHandler: verifySession<FastifyRequest>() }`. If the endpoint must be public,
   say so to the user, return only public fields, and add sign-up page routes to `PUBLIC_ROUTES` in
   `riski-ilmo-backend/src/util/errorHandler/ilmoittautuminenErrors.ts`.
5. **New resource only:** export it in `riski-ilmo-backend/src/routes/routeBarrel.ts` and register
   it in `riski-ilmo-backend/src/routes/registerRoutes.ts`.

## Frontend
6. **Handler:** one file per request in `ilmo-frontend/src/handlers/network-handlers/`, or its
   `fetch/` folder for reads. Copy a similar handler for the timeout and error handling.
7. **Types:** `ilmo-frontend/src/types/`.
8. **Mock data:** if a page loads it at start, add a `localdev` version, as in
   `ilmo-frontend/src/utils/services/fetchPublicData.ts`.

## Finish
9. Add tests in `riski-ilmo-backend/src/util/vitest/<resource>.test.ts`: one that works, one with bad
   input, and one without a session if it needs login. New tests are fine; ask before changing old ones.
10. Run `node agents/scripts/code-map.mjs`. In `agents/docs/code-map/routes.md`, check that the
    endpoint has the right login and caller, and that no request is listed without a route.
11. Follow `.claude/skills/run-and-verify/SKILL.md`.
