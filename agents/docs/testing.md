---
covers:
  - riski-ilmo-backend/src/util/vitest/**
  - riski-ilmo-backend/src/envconfig/testConfig.ts
  - riski-ilmo-backend/vitest.config.ts
  - riski-ilmo-backend/Dockerfile.test
  - ilmo-frontend/src/tests&data/tests/**
  - ilmo-frontend/Dockerfile.test
  - ilmo-frontend/playwright.config.ts
  - .mcp.json
---

# Testing

Type-checking needs no permission. Ask before running tests, and before editing existing ones.

## Type-check

| Side | Command | Expected result |
|---|---|---|
| Backend | `pnpm exec tsc --noEmit` in `riski-ilmo-backend/` | No errors |
| Frontend | `pnpm typecheck` in `ilmo-frontend/` | Only `TS6133` and `TS6198` (unused variable) errors, 12 on 2026-12-27 |

- Don't add new errors. Don't remove the unused variables either without asking: some are kept on
  purpose as reminders.
- The backend's `pnpm build` also compiles the tests, so a type error in a test breaks the
  production image.

## Which tests to run

| Changed | Test |
|---|---|
| `riski-ilmo-backend/src/routes/<resource>/` | `riski-ilmo-backend/src/util/vitest/<resource>.test.ts` |
| Admin accounts | `riski-ilmo-backend/src/util/vitest/admin.test.ts` |
| Participant count stream | `riski-ilmo-backend/src/util/vitest/stream.test.ts` |
| Schema, validation or error handling | All backend tests |
| Login, or creating an event in the UI | `login.setup.ts` and `mainpath.test.ts` in `ilmo-frontend/src/tests&data/tests/` |
| Radio options, grouped fields | `ilmo-frontend/src/tests&data/tests/groups.test.ts` |
| Headers and text blocks in forms, CSV export | `ilmo-frontend/src/tests&data/tests/headers.test.ts` |
| Admin overlay | `ilmo-frontend/src/tests&data/tests/overlay.test.ts` |
| Public front page, sign-up page | `ilmo-frontend/src/tests&data/tests/publicevents.test.ts` |
| Styles or layout | Visual check, below |

## Backend tests (Vitest)

HTTP tests against an **already running** backend; they don't import the server.

- Run `pnpm test:run` in `riski-ilmo-backend/`. For one file, add its name: `pnpm test:run event`.
- `TEST_API_URL`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` have local defaults in
  `riski-ilmo-backend/src/envconfig/testConfig.ts`. The admin values must match the server's.
- Files run one at a time, because they share a database.
- `ALLOW_WIPE_DB=true` turns on a test that deletes all events. Leave it unset outside CI. It logs
  in as `ADMIN_EMAIL`, because only the superadmin can call `/meta/wipe-db`.
- Use the helpers in `riski-ilmo-backend/src/util/vitest/testHelpers.ts` (`api`,
  `createTestEvent`, `deleteTestEvent`) and the payloads in
  `riski-ilmo-backend/src/util/vitest/testPayloads.ts`.

## End-to-end tests (Playwright, Firefox)

- Needs the backend and the frontend running. `pnpm test` in `ilmo-frontend/` opens the Playwright
  UI and works only on Windows. There, run the `setup` project before the other
  tests, and again when they get a 401: the saved session expires.
- Without the UI: `PLAYWRIGHT_BROWSERS_PATH=./.playwright-browsers pnpm exec playwright test` in
  `ilmo-frontend/`. For one file, add its name.
- `login.setup.ts` runs first and saves the admin session. A test that needs a login adds
  `test.use({ storageState: AUTH_FILE })`; the others run logged out.
- The login uses `ADMIN_EMAIL`/`ADMIN_PASSWORD` from the shell, or else the login page's defaults.
- Tests run in parallel on one database. Create a test's own event with `testEvents` in
  `ilmo-frontend/src/tests&data/tests/helpers/fixtures.ts`, which deletes it afterwards.
- `test.fail` marks a known bug. When the bug is fixed the test is reported as failed: change it to
  `test`.
- To run the backend tests and then these in containers, as CI does: "Test containers" in
  `agents/docs/run-advanced.md`.

## Visual check

- Stay inside `ilmo-frontend/`. Run Vite with `VITE_ENVIRONMENT=localdev` and
  `VITE_BACKEND_URL=http://mock-api.test`.
- `localdev` has mock data for the front page, admin home and sign-up page. Mock other requests
  with Playwright's `page.route`.
- To look at or click through a page, use the `playwright` MCP server (set up in `.mcp.json`).
- Use the Playwright Firefox in `ilmo-frontend/.playwright-browsers` (set
  `PLAYWRIGHT_BROWSERS_PATH`), not the system browsers.
- Keep temporary specs and screenshots outside the repo. Run them from `ilmo-frontend/` with
  `--config <path to your config>`, and `NODE_PATH` set to its `node_modules`.
- Against a real backend, use `VITE_ENVIRONMENT=production`. `development` pre-fills fields, which
  breaks checks on empty forms.
