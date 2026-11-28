# setting up claude after container run:

## After building, connect Claude's browser once, in the container terminal:

The `postCreateCommand` in `devcontainer.json` runs once, after the container is first created or rebuilt. It does the following, in order, and stops at the first step that fails:

1. **Registers Claude's browser.** `claude mcp add --scope user playwright -- playwright-mcp --browser firefox --headless` connects Claude Code to the Playwright MCP server that is built into the image, so Claude can open pages in a headless Firefox. The setting is lost on every rebuild, which is why it runs here.
2. **Installs the frontend's dependencies.** `pnpm install --frozen-lockfile` in `ilmo-frontend` installs exactly the versions in `pnpm-lock.yaml`. If `package.json` and the lockfile disagree, the install fails instead of changing the lockfile.
3. **Installs the frontend's test browser.** `pnpm exec playwright install firefox` downloads the Firefox build that matches the frontend's `@playwright/test` version. Claude's browser uses a separate Firefox build, so updating one never breaks the other.
4. **Installs the backend's dependencies.** This is the same locked install as step 2, run in `riski-ilmo-backend`.
5. **Generates the Prisma client.** `pnpm exec prisma generate` builds the database client into `src/generated/prisma`. The backend can't compile or run its tests without it.

If you change a dependency, run `pnpm install` yourself in that project and commit the updated `pnpm-lock.yaml`.
