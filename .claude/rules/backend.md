---
paths:
  - "riski-ilmo-backend/**"
---

# Backend rules

- **Resources:** `riski-ilmo-backend/src/routes/<resource>/` holds `<resource>Routes.ts` (validation,
  auth, status codes) and `<resource>.service.ts` (Prisma calls).
- **Auth:** protect routes with `{ preHandler: verifySession<FastifyRequest>() }`. Leave public only
  what the public pages need.
- **Validation:** parse input with the Zod schemas in `riski-ilmo-backend/src/validation/`.
- **Errors:** throw `new AppError(status, message)` instead of building error replies. The central
  handler also turns a `ZodError` into a 400.
- **Participants and counts:** anything that depends on a form's participant count or order runs in a
  `Serializable` transaction. Send emails and broadcasts only after it has committed.
- **Imports:** relative paths ending in `.js`. There are no path aliases, they break in `dist`.
- `riski-ilmo-backend/src/generated/prisma/` is made by `prisma generate`. Never edit it.
