---
covers:
  - .github/dependabot.yml
  - .github/workflows/pr-test-and-merge.yml
  - .github/workflows/sync-dev.yml
---

# Workflows

The production deploy (`.github/workflows/main.yml`) is in `agents/docs/deployment.md`.

## Dependency updates

- Dependabot (`.github/dependabot.yml`) opens one monthly pull request to `master`
  with minor and patch updates and all GitHub Actions updates.
  `.github/workflows/pr-test-and-merge.yml` merges it when the tests pass,
  which deploys it. Other majors go to `dev`.
- `.github/workflows/sync-dev.yml` merges `master` into `dev` after each push to `master`. On a
  conflict it fails, and the merge is done by hand.
- Both need `AUTOMATION_TOKEN`, a fine-grained token for this repo with write access to Contents,
  Pull requests and Workflows. Add it as an Actions secret and as a Dependabot secret.
