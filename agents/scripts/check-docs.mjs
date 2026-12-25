// Fails (exit code 1) when the agent docs and the code disagree. Run by CI and by Claude's Stop hook.
//   node agents/scripts/check-docs.mjs
// It proves that paths, commands and the code map are right. It can't tell if a sentence is still
// true: for that, each doc lists the code it covers, and the reviewer reads both.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { ROOT, findStaleMaps, listRepoFiles, read } from "./code-map.mjs";

const MAX_AGENTS_LINES = 60; // AGENTS.md is loaded into every session
const PACKAGES = ["ilmo-frontend/package.json", "riski-ilmo-backend/package.json"];
const PNPM_BUILTINS = ["add", "dlx", "exec", "install", "run"];

const files = listRepoFiles();
const topLevelNames = new Set(files.map((file) => file.split("/")[0]));
const problems = [];

// The files agents read. The generated code map is checked separately.
const docs = files.filter((file) =>
  ["AGENTS.md", "agents/REVIEW.md", ".claude/CLAUDE.md"].includes(file)
  || /^agents\/docs\/(components\/)?[^/]+\.md$/.test(file)
  || /^\.claude\/(rules|skills|agents)\/.+\.md$/.test(file));

// Turns a path pattern into a regular expression: ** is anything, * and <name> stay in one folder
const toRegExp = (pattern) => {
  const source = pattern
    .replace(/<[^>]*>/g, "*")
    .replace(/[.+^${}()|[\]\\?]/g, "\\$&")
    .replace(/\*+/g, (stars) => (stars.length > 1 ? ".*" : "[^/]*"));
  return new RegExp(`^${source}`);
};

// Files that exist only after a build or install (dist, generated code) are fine if git ignores them
const isIgnoredByGit = (file) => {
  try {
    execFileSync("git", ["check-ignore", "-q", file], { cwd: ROOT, stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};

const pathExists = (name) => {
  if (/[*<]/.test(name)) {
    const pattern = toRegExp(name);
    return files.some((file) => pattern.test(file));
  }
  return existsSync(path.join(ROOT, name)) || isIgnoredByGit(name.replace(/\/$/, ""));
};

// Reads the values and lists between the --- lines at the top of a file
const readFrontmatter = (text) => {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
  const result = {};
  let key;
  for (const line of block.split("\n")) {
    const item = /^\s+- (.+)$/.exec(line);
    if (item && key) (result[key] ||= []).push(item[1].trim().replace(/^["']|["']$/g, ""));
    const pair = /^([\w-]+):\s*(.*)$/.exec(line);
    if (pair) [key, result[pair[1]]] = [pair[1], pair[2]];
  }
  return result;
};

// Everything after "pnpm" that works in this repo: scripts, and tools the packages install
const pnpmCommands = new Set(PNPM_BUILTINS);
for (const file of PACKAGES) {
  const { scripts, dependencies, devDependencies } = JSON.parse(read(file));
  for (const name of Object.keys({ ...scripts, ...dependencies, ...devDependencies })) {
    pnpmCommands.add(name);
  }
}

for (const doc of docs) {
  const text = read(doc);
  const { paths, covers, name, description } = readFrontmatter(text);

  // Paths and commands are recognized by their `backticks` or code blocks
  const code = [...text.matchAll(/```[\s\S]*?```|`[^`\n]+`/g)].map((match) => match[0].replace(/`/g, " "));
  for (const word of new Set(code.join(" ").split(/[\s,()"']+/))) {
    if (!word.includes("/") || !topLevelNames.has(word.split("/")[0])) continue;
    if (!pathExists(word)) problems.push(`${doc}: "${word}" doesn't exist`);
  }
  for (const [, command] of code.join("\n").matchAll(/\bpnpm ([\w:-]+)/g)) {
    if (!pnpmCommands.has(command)) problems.push(`${doc}: "pnpm ${command}" isn't a script or tool`);
  }

  for (const pattern of [paths ?? [], covers ?? []].flat()) {
    if (!pathExists(pattern)) problems.push(`${doc}: the pattern "${pattern}" matches no file`);
  }
  if (/^agents\/docs\//.test(doc) && !covers) problems.push(`${doc}: has no "covers:" list`);

  // Claude Code silently skips a skill that isn't in skills/<name>/SKILL.md
  if (doc.startsWith(".claude/skills/")) {
    const folder = /^\.claude\/skills\/([^/]+)\/SKILL\.md$/.exec(doc)?.[1];
    if (!folder) problems.push(`${doc}: a skill must be .claude/skills/<name>/SKILL.md to load`);
    else if (name !== folder || !description) {
      problems.push(`${doc}: needs "name: ${folder}" and a description at the top`);
    }
  }
}

const agentsLines = read("AGENTS.md").trimEnd().split("\n").length;
if (agentsLines > MAX_AGENTS_LINES) {
  problems.push(`AGENTS.md: ${agentsLines} lines, the limit is ${MAX_AGENTS_LINES}. Move details to agents/docs/`);
}

const staleMaps = findStaleMaps();
if (staleMaps.length > 0) {
  problems.push(`${staleMaps.join(", ")}: out of date. Run: node agents/scripts/code-map.mjs`);
}

if (problems.length > 0) {
  console.error(`Docs and code disagree:\n${problems.map((problem) => `- ${problem}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Docs are in sync (${docs.length} files checked)`);
}
