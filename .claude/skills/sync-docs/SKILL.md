---
name: sync-docs
description: Use when the docs check fails, or after a change to how the project is built, run, tested, deployed or structured.
---

# Keep the agent docs true

1. `node agents/scripts/code-map.mjs` rebuilds `agents/docs/code-map/`. Never edit those files by hand.
   A poor description there means the comment above the function is missing or unclear: fix the comment.
2. `node agents/scripts/check-docs.mjs` lists paths, commands and patterns that no longer exist.
3. Find the docs whose `covers:` list includes the files you changed, and correct any sentence your
   change made untrue. The scripts can't see those.

## Where a fact belongs
Write each fact once and link to it elsewhere.

| Fact | File |
|---|---|
| Needed in every task | `AGENTS.md`, at most 60 lines |
| Needed when touching certain files | `.claude/rules/`, with `paths:` |
| Steps for one kind of task | `.claude/skills/<name>/SKILL.md` |
| How something works, or why | `agents/docs/` |
| What a reviewer must check | `agents/REVIEW.md` |

Show the user the wording before changing `AGENTS.md`, `.claude/CLAUDE.md` or `.claude/rules/`.
