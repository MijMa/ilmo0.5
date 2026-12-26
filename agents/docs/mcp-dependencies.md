---
covers:
  - .mcp.json
---

# MCP dependencies

What each MCP server in `.mcp.json` needs on the development machine, apart from its key. Keys are
in `agents/docs/mcp-keys.md`.

| Server | Runs | Needs on the machine |
|---|---|---|
| `playwright` | locally, started by Claude Code | Frontend packages installed and Playwright's Firefox in `ilmo-frontend/.playwright-browsers` |
| `github` | on GitHub's servers | Nothing |
| `azure` | locally, started by Claude Code | Node.js, and an Azure sign-in |

## azure
A template, not final: the cloud provider may change from Azure.

- **The server:** `npx` downloads the npm package `@azure/mcp` the first time Claude Code starts,
  and again when a new version is out (`@latest`). Nothing is installed in the repo or added to a
  `package.json`.
- **Where it goes:** npm's cache, `%LocalAppData%\npm-cache\_npx\<id>\` on Windows. It isn't on the
  PATH and can be deleted at any time; the next start downloads it again. The size hasn't been
  checked.
- **On native Windows** `npx` may need the command `cmd` with the args `/c npx ...`.

### Setup
1. Install the Azure CLI: `winget install --exact --id Microsoft.AzureCLI`, then reopen the terminal.
2. Run `az login`. It opens the browser for the Microsoft sign-in and saves it in the user's `.azure`
   folder. The server reads it from there, so nothing is configured in the repo.
3. Restart Claude Code and approve the `azure` server. `az account show` shows who is signed in.
   When the sign-in expires, run `az login` again.

Agents don't run `az login` themselves: it needs the user's browser and account. Ask the user to
type `! az login` in the Claude Code prompt.

A service principal (`AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`) can replace the
Azure CLI sign-in, for example in Claude Code on the web. It isn't set up: the `headersHelper` in
`agents/docs/mcp-keys.md` only works for servers reached over HTTP, so those variables aren't loaded
from `.env.claude` or `.env.agents`.

### Removing it
1. Delete the `azure` entry from `.mcp.json`, and this section.
2. Optionally delete the `_npx\<id>` folder that holds `node_modules\@azure`.
3. If the Azure CLI was installed only for this, uninstall it like any Windows program. That also
   removes its saved sign-in.
