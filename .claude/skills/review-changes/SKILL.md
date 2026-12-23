---
name: review-changes
description: Use only when the user asks for a review of the current changes, or when the finish hook asks for one after a very big change (500+ changed code lines). Runs a separate read-only reviewer.
argument-hint: "[commit to compare with]"
context: fork
agent: code-reviewer
---

Review the changes in this repo's working copy.

Compare with this commit: `$ARGUMENTS`. If it's empty, compare with `HEAD`. If there are no uncommitted
changes either, review the latest commit.

- `git diff <commit>` shows the changes to files git knows.
- `git status --short` shows new files (`??`). Read those directly.

End your answer with this line, because the agent that called you reads it:
"Next: fix the Important findings, then tell the user about the rest."
Leave the line out if you found nothing.
