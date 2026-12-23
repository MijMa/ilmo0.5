// Claude Code hook: checks Claude's work before it finishes a turn. Set up in .claude/settings.json.
// - UserPromptSubmit: takes a snapshot of the repo when a turn starts
// - Stop:             compares with the snapshot. If files changed, it updates the code map, checks
//                     the docs, and asks for a review of very big changes
// - SubagentStart, SubagentStop: remember what the reviewer looks at, and when it has finished
// - Interrupt, StopFailure: start the checks over when a turn breaks off, since Stop doesn't run then
// Each reason blocks a limited number of times, so Claude can't get stuck.
import { execFileSync, spawnSync } from "node:child_process";
import {
  appendFileSync, copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Reviews are mostly off for now: only very big changes get one. Before that the values were 15 and true
const REVIEW_FROM_LINES = 500; // changed code lines that trigger a review
const REVIEW_ALL_SENSITIVE = false; // true: any change to SENSITIVE code gets a review
const MAX_DOC_BLOCKS = 2; // after this many tries, tell the user instead
const REVIEW_TIMEOUT_MS = 15 * 60 * 1000; // a reviewer silent for this long has failed
const KEEP_SESSIONS_MS = 14 * 24 * 60 * 60 * 1000; // older session folders are deleted
const REVIEWER = "code-reviewer"; // the name in .claude/agents/code-reviewer.md
// Code worth reviewing. Styles and docs aren't on the list.
const CODE =
  /^(ilmo-frontend|riski-ilmo-backend|agents\/scripts|\.github|\.claude\/hooks)\/.*\.(tsx?|m?js|prisma|sql|sh|ya?ml)$/;
const DOCKER = /(^|\/)(docker-compose\.yml|entrypoint\.sh|Dockerfile[^/]*)$/;
const NOT_REVIEWED = /testData\/|pnpm-lock\.yaml$|\/generated\//;
const isCode = (file) => (CODE.test(file) || DOCKER.test(file)) && !NOT_REVIEWED.test(file);
// Code where even a one-line change gets a review, when REVIEW_ALL_SENSITIVE is on
const SENSITIVE =
  /^(riski-ilmo-backend\/(src\/(routes|auth|validation)|prisma)|ilmo-frontend\/src\/(auth|validation))\//;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const MAP_DIR = "agents/docs/code-map";
const GATE_DIR = path.join(os.tmpdir(), "ilmo-finish-gate"); // one folder per session
const reply = (output) => console.log(JSON.stringify(output));

// Runs git and returns its output. Warnings (stderr) are hidden, e.g. the ones about line endings.
const git = (args, env = {}) =>
  execFileSync("git", ["-c", "core.quotepath=off", "-c", "core.safecrlf=false", ...args], {
    cwd: ROOT, env: { ...process.env, ...env }, encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024,
  });

// ---------- One session's files: a log of events, and git objects of its snapshots ----------

const openSession = (sessionId) => {
  const folder = path.join(GATE_DIR, String(sessionId).replace(/[^\w-]/g, ""));
  const log = path.join(folder, "log.jsonl");
  mkdirSync(path.join(folder, "objects"), { recursive: true });

  // Snapshots are stored in the session folder, so the repo's own .git and staging stay untouched
  const gitPath = (name) => path.resolve(ROOT, git(["rev-parse", "--git-path", name]).trim());
  const objects = {
    GIT_OBJECT_DIRECTORY: path.join(folder, "objects"),
    GIT_ALTERNATE_OBJECT_DIRECTORIES: gitPath("objects"),
  };

  // The commit, and every file as it is right now (a git tree)
  const takeSnapshot = () => {
    const index = path.join(folder, `index-${process.pid}`);
    if (existsSync(gitPath("index"))) copyFileSync(gitPath("index"), index);
    git(["add", "--all"], { ...objects, GIT_INDEX_FILE: index });
    const tree = git(["write-tree"], { ...objects, GIT_INDEX_FILE: index }).trim();
    rmSync(index);
    return { head: git(["rev-parse", "HEAD"]).trim(), tree, at: new Date().toISOString() };
  };

  return {
    takeSnapshot,
    // Changed lines per file between two commits or trees: { file: lines }. Binary files count as 0.
    diff: (from, to) => {
      const output = git(["diff", "--numstat", "--no-renames", from, to], objects);
      const rows = [...output.matchAll(/^(\d+|-)\t(\d+|-)\t(.+)$/gm)];
      return Object.fromEntries(
        rows.map(([, added, deleted, file]) => [file, (Number(added) || 0) + (Number(deleted) || 0)]),
      );
    },
    // Events are only added to the end, so hooks that run at the same time can't lose each other's
    addEvent: (event) => appendFileSync(log, JSON.stringify(event) + "\n"),
    readEvents: () =>
      existsSync(log)
        ? readFileSync(log, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line))
        : [],
  };
};

const deleteOldSessions = () => {
  for (const name of readdirSync(GATE_DIR)) {
    const entry = path.join(GATE_DIR, name);
    if (Date.now() - statSync(entry).mtimeMs > KEEP_SESSIONS_MS) rmSync(entry, { recursive: true });
  }
};

// Goes through the events and returns where things stand now:
// - snapshot: the repo when the turn started
// - pending: { snapshot, files } of earlier changes without a review. Small ones add up over turns.
// - reviewed: the repo when the last finished review started
const readState = (events) => {
  let state = {};
  for (const event of events) {
    if (event.type === "turnStarted") state = { ...state, snapshot: event.snapshot, turnOpen: true };
    if (event.type === "docsBlocked") state.docBlocks = (state.docBlocks ?? 0) + 1;
    if (event.type === "reviewAsked") state.reviewAsked = "open";
    if (event.type === "reviewStarted") state.runningReview = event.snapshot;
    if (event.type === "reviewFinished") {
      state.reviewed = state.runningReview;
      state.runningReview = undefined;
      if (state.reviewAsked) state.reviewAsked = "done";
    }
    if (event.type === "turnBroken") {
      state = { snapshot: state.snapshot, turnOpen: state.turnOpen, pending: state.pending };
    }
    if (event.type === "turnFinished") state = { pending: event.pending };
  }
  return state;
};

// ---------- What changed ----------

// Files that changed since a snapshot, whichever tool changed them.
// Files that only came with a pull or a branch switch are left out: they aren't Claude's work.
const changedFiles = (session, before, now) => {
  const names = Object.keys(session.diff(before.tree, now.tree));
  if (before.head === now.head) return names;
  const newCommits = git([
    "log", "--no-merges", "--no-renames", "--format=", "--name-only", `--since=${before.at}`,
    `${before.head}..${now.head}`,
  ]).split("\n");
  const own = new Set([...newCommits, ...Object.keys(session.diff(now.head, now.tree))]);
  const committed = session.diff(before.head, now.head);
  return names.filter((name) => own.has(name) || !(name in committed));
};

// After a review, small edits are taken as its fixes. Only larger new work needs another review.
const needsReview = (session, state, files, now) => {
  const from = state.reviewed ?? state.pending?.snapshot ?? state.snapshot;
  const changes = Object.entries(session.diff(from.tree, now.tree))
    .filter(([file]) => files.includes(file) && isCode(file));
  const lines = changes.reduce((sum, [, count]) => sum + count, 0);
  if (lines >= REVIEW_FROM_LINES) return true;
  return REVIEW_ALL_SENSITIVE && !state.reviewed && changes.some(([file]) => SENSITIVE.test(file));
};

// ---------- Hook events ----------

const startTurn = (session) => {
  deleteOldSessions();
  // An open turn keeps its snapshot, so changes from before an interruption are still checked
  if (readState(session.readEvents()).turnOpen) return;
  session.addEvent({ type: "turnStarted", snapshot: session.takeSnapshot() });
};

const runScript = (name) =>
  spawnSync(process.execPath, [`agents/scripts/${name}`], { cwd: ROOT, encoding: "utf8" });

const finishTurn = (session) => {
  const state = readState(session.readEvents());
  if (!state.turnOpen) return;
  // The reviewer works in the background. Claude continues when it's done, and stops again later.
  if (state.runningReview && Date.now() - Date.parse(state.runningReview.at) < REVIEW_TIMEOUT_MS) return;

  let now = session.takeSnapshot();
  const changed = changedFiles(session, state.snapshot, now);
  const files = [...new Set([...(state.pending?.files ?? []), ...changed])];
  const tasks = []; // what Claude still has to do
  const notes = []; // what the user should know if it wasn't done
  let reviewMissing = false;

  if (changed.length > 0) {
    runScript("code-map.mjs");
    now = session.takeSnapshot(); // the code map may have changed
    const uncommitted = Object.keys(session.diff(now.head, now.tree));
    const mapIsUncommitted = uncommitted.some((file) => file.startsWith(MAP_DIR));
    if (now.head !== state.snapshot.head && mapIsUncommitted && !state.docBlocks) {
      session.addEvent({ type: "docsBlocked" });
      tasks.push(`${MAP_DIR}/ was updated after your commit. Commit it too, or CI's docs check fails.`);
    }

    const docs = runScript("check-docs.mjs");
    const docProblems = docs.status === 0 ? "" : docs.stderr.trim();
    if (docProblems && (state.docBlocks ?? 0) < MAX_DOC_BLOCKS) {
      session.addEvent({ type: "docsBlocked" });
      tasks.push(`${docProblems}\nFix this with the sync-docs skill.`);
    } else if (docProblems) notes.push(`The agent docs are still out of sync.\n${docProblems}`);

    // Once the review asked for here is done, its fixes don't start another round
    reviewMissing = state.reviewAsked !== "done" && needsReview(session, state, files, now);
    if (reviewMissing && !state.reviewAsked) {
      session.addEvent({ type: "reviewAsked" });
      const base = (state.pending?.snapshot ?? state.snapshot).head;
      tasks.push(
        `Run the review-changes skill with the argument ${base}. Fix its Important findings, `
        + "then tell the user about the other findings.",
      );
    } else if (reviewMissing) notes.push("The code review didn't run for this change.");
  }

  if (tasks.length > 0) {
    reply({ decision: "block", reason: `Before you finish:\n\n${tasks.join("\n\n")}` });
    return;
  }
  const allReviewed = files.length === 0 || (state.reviewed && !reviewMissing);
  const pending = allReviewed ? undefined : { snapshot: state.pending?.snapshot ?? state.snapshot, files };
  session.addEvent({ type: "turnFinished", pending });
  if (notes.length > 0) reply({ systemMessage: notes.join("\n\n") });
};

const breakTurn = (session) => session.addEvent({ type: "turnBroken" });

const startReview = (session, input) => {
  if (input.agent_type !== REVIEWER) return;
  session.addEvent({ type: "reviewStarted", snapshot: session.takeSnapshot() });
};

const finishReview = (session, input) => {
  if (input.agent_type === REVIEWER) session.addEvent({ type: "reviewFinished" });
};

// A bug in this file must not stop Claude from working, so errors are only shown to the user
try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const handlers = {
    UserPromptSubmit: startTurn,
    Stop: finishTurn,
    SubagentStart: startReview,
    SubagentStop: finishReview,
    Interrupt: breakTurn,
    StopFailure: breakTurn,
  };
  handlers[input.hook_event_name]?.(openSession(input.session_id), input);
} catch (error) {
  reply({ systemMessage: `finish-gate.mjs failed, so nothing was checked: ${error.message}` });
}
