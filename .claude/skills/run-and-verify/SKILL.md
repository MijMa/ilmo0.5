---
name: run-and-verify
description: Use when starting, restarting, building or testing the app, or to check that a finished change works.
---

# Run and verify

1. **Type-check** each side you changed. No permission needed. `agents/docs/testing.md` lists the errors
   that already exist.
2. **Pick the smallest check** from the "Which tests to run" table in `agents/docs/testing.md`.
3. **See what must restart first** in the "What changed → what to rerun" table in
   `agents/docs/run-local.md`. An old backend build is the usual reason for a confusing test result.
4. **Ask once** before starting anything, and name all of it: what you'll start, on which ports, and
   which tests you'll run. Start the "Default setup" in `agents/docs/run-local.md`, unless the user
   asks for something else. For containers or compose, read `agents/docs/run-advanced.md`.
5. **Start Docker from PowerShell**, never from Git Bash.
6. **When a test fails, rerun only that test** Run the whole suite once at the end, not after every fix.
7. **Stop what you started**, by its process id. Leave the user's own processes running.
8. **Report** what ran and its result. If something wasn't run, say so.
