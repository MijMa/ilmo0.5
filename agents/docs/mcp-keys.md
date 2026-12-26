---
covers:
  - .mcp.json
  - agents/scripts/mcp-headers.mjs
---

# MCP keys

Keys for MCP servers belong in `.env.claude` or `.env.agents` in the repo root. Git and Docker ignore
both (`.env.*`). Don't put keys in personal agent folders, such as `~/.claude/` (including
`settings.json`), or in `.mcp.json`, docs or any other committed file. What each server needs
installed is in `agents/docs/mcp-dependencies.md`.

| Variable | Used by |
|---|---|
| `GITHUB_MCP_TOKEN` | `github` server in `.mcp.json` |

## Loading
No setup: put the key in either file as `NAME=value`. The `headersHelper` of the server in
`.mcp.json` runs `agents/scripts/mcp-headers.mjs`, which reads it when Claude Code connects. Without
a key in the files, an environment variable of the same name is used.

## Rules for agents
- Don't read, edit or print these files, and don't run the script to see a key. Ask the user to add
  or change a key.
- Using an MCP server with its key is fine.
- For a new key: give the server the same `headersHelper`, and add the server and variable name to
  `KEYS` in the script and to the table above.
