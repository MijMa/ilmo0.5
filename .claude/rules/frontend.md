---
paths:
  - "ilmo-frontend/**"
---

# Frontend rules

- **Routes** are in `ilmo-frontend/src/routes.tsx`. Public pages: `/` and
  `/ilmoittautuminen/:formId`. Pages under `/admin` are lazy-loaded and sit behind `RequireSession`,
  except the login page `/admin/kirjaudu`.
- **Requests:** one handler per request in `ilmo-frontend/src/handlers/network-handlers/` (reads in
  its `fetch/` folder), account requests in `ilmo-frontend/src/auth/handlers/`. Write the URL as
  `backendURI + "/path"` in the axios call, because the code map finds callers that way.
- **Imports:** use the `src/` alias across folders.
- **Zod** is loaded lazily. Use `getZodSync()` and handle `null`, or `await loadZod()`; never import
  `zod` directly.
- **Mock data:** a new field on an event, form or participant also goes into
  `ilmo-frontend/src/tests&data/`, so `localdev` keeps working.
- Ask before removing unused variables or parameters. Some are kept as reminders and should be considered as features before removal.
