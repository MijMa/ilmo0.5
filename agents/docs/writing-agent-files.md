---
covers:
  - AGENTS.md
  - agents/**
  - .claude/**
---

# Writing agent files

The agent files (`AGENTS.md`, `agents/` and `.claude/`) form this project's model context architecture:
they decide what an agent knows, when it learns it, and how its work is checked.

This page is for whoever revises those files later. It says what they are meant to achieve, so that each
revision moves them in the same direction. The files and tools may change; these goals stay. If a
revision helps one goal but hurts another, tell the user about the trade-off before making it.

## Enable automatic code review
Code changes get reviewed without anyone having to ask. The reviewer starts with a fresh context, so it
judges the change itself and not the reasoning that led to it.

**Steer towards:** checks that can be confirmed in the code. When a bug slips through a review, add what
would have caught it. When the reviewer keeps reporting something that doesn't matter, remove it.

## Enhance code quality
Agents should write code that fits this project the first time, and the review catches the rest.

**Steer towards:** this project's own conventions, and the mistakes that would really hurt here. Leave
out general advice that applies to any project. When the user corrects the same thing twice, it's
missing from the agent files or unclear in them.

## Minimize the context loaded into each session
Everything that is always loaded costs attention in every task, also where it doesn't matter.

**Steer towards:** an always-loaded file with only what every task needs. Let the rest load when a certain
file is touched, a certain kind of task starts, or a link is followed. When a file grows, first look for
what can be removed or loaded later.

## Give explicit paths for specific tasks
An agent that starts a known kind of task should be told where to begin, which files to change, in which
order, and how to verify the result.

**Steer towards:** exact files and commands instead of descriptions. When a new kind of task keeps coming
up, give it its own path. When an agent missed a file, add that file to the path it followed.

## Prevent rediscovering how the project works
Agents shouldn't have to work out the same basics in every session: how the parts fit together, how to
start them, and how and when to rerun them after a change.

**Steer towards:** answers in the place where an agent looks first. When an agent had to search for
something that the next one will need too, write the answer down there.

## Keep documentation synchronized with the code and architecture
A wrong doc is worse than a missing one, because agents trust it.

**Steer towards:** docs that are updated in the same change as the code. Generate what can be generated,
let scripts check what can be checked, and state which code a doc covers, so it's clear when it needs
another look. Remove a doc that nobody can keep true.
