---
name: implement-multiple-issues
description: Use when the user gives several issues or tasks to implement at once, or asks to divide work between multiple agents.
---

# Implement multiple issues with multiple agents

You are the coordinator: you scope, divide, check and report. The agents write the code. The order comes
from what the tasks build on: what others depend on is done first.

## 1. Scope every issue before dividing anything
For each issue, find out:
- which files it changes. Search `agents/docs/code-map/` before opening source files
- which side it touches, and which skill in `.claude/skills/` covers it
- which other issues need its result, or change the same files
- whether it already exists in the code
- what is unclear, and what is on the "Ask first" list in `AGENTS.md`

## 2. Give each issue a level
| Level | What it changes | Examples |
|---|---|---|
| 1 | What everything else builds on | Prisma schema, form contract, shared types, folder structure |
| 2 | Backend behavior | Services, endpoints, validation, login |
| 3 | Shared frontend code | Hooks, network handlers, shared components |
| 4 | One page or component | A view, a single input |
| 5 | Details | Styles, texts |

- Level 1 comes first. Within a level, start with the issue that affects the most files and other issues.
- Split an issue that covers several levels, and do its parts in level order.

## 3. Divide the work
- One agent gets one task that it can finish and check by itself. Combine small tasks in the same area.
- Two agents never change the same file at the same time. Combine those tasks, or do them in turn.
- Run agents in parallel only within a level, at most three at once. Do level 1 tasks one at a time.
- If the issues are small or all touch the same files, do them yourself in level order.

Show the user the division: level, task, files, and what runs in parallel. Include all open questions and
permissions, because agents can't ask the user themselves. Start when the user has approved it.

## 4. Run one level at a time
Agents work in the same working copy, not in separate worktrees: those start from `origin/master` by
default, without the work on `dev` or uncommitted changes. Check `git status` first, and tell the user if
a task touches files that already have uncommitted changes.

Give each agent:
- the issue, and what counts as done
- the files it may change, and the skill to follow
- what earlier levels changed that it builds on
- these limits: don't change other files, but report it if that's needed. Don't commit, install, start the
  app, run tests, update the code map or start a review. The coordinator does those
- what to report: changed files, decisions made, and anything unfinished

## 5. Check before starting the next level
1. Read the diff: does it do what the issue asked, and only in the agreed files?
2. Type-check each side that changed. Fix errors now, since the next level builds on this one.
3. If a result changes the scope of later tasks, update the division and tell the user.

## 6. Finish once, for all issues together
1. Run `node agents/scripts/code-map.mjs`, and correct the docs with the `sync-docs` skill.
2. If the whole result is 500+ changed code lines, run `review-changes` on it and fix its Important
   findings.
3. Follow `.claude/skills/run-and-verify/SKILL.md`. There is one backend and one test database, so tests
   run once here and never in parallel.
4. Report per issue: done, partly done or not done, and what was checked.
