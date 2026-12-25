// Generates the code index in agents/docs/code-map/ from the source code.
//   node agents/scripts/code-map.mjs           writes the files
//   node agents/scripts/code-map.mjs --check   only tells if they are out of date (exit code 1)
// Uses only Node built-ins and git, so it runs without installing anything.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const MAP_DIR = "agents/docs/code-map";
const BACKEND = "riski-ilmo-backend/src/";
const FRONTEND = "ilmo-frontend/src/";
const SUMMARY_LENGTH = 110;

// Reads a file with Windows line endings normalized, so results are the same on every machine
export const read = (file) => readFileSync(path.join(ROOT, file), "utf8").replace(/\r\n/g, "\n");

// Every file git tracks or would track: new files are included, ignored and deleted ones aren't.
// Sorted by character code, so the order doesn't depend on the machine's language settings.
export const listRepoFiles = () => {
  const output = execFileSync(
    "git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  return [...new Set(output.split("\0"))]
    .filter((file) => file && existsSync(path.join(ROOT, file)))
    .sort((a, b) => (a < b ? -1 : 1));
};

// Replaces comments with spaces. Positions stay the same as in the original text, so a match
// found in the result can be looked up in the original.
const blankComments = (code) =>
  code.replace(
    /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
    (match) => (match.startsWith("/") ? match.replace(/[^\n]/g, " ") : match),
  );

// Returns the text inside a bracket pair, given the position of the opening bracket
const insideBrackets = (code, start) => {
  let depth = 0;
  for (let i = start; i < code.length; i++) {
    if ("([{".includes(code[i])) depth++;
    if (")]}".includes(code[i])) depth--;
    if (depth === 0) return code.slice(start + 1, i);
  }
  return code.slice(start + 1);
};

// Cuts a text at the first comma that isn't inside brackets or a string
const firstArgument = (args) => {
  let depth = 0;
  let quote = null;
  for (let i = 0; i < args.length; i++) {
    const char = args[i];
    if (quote) {
      if (char === quote) quote = null;
    } else if ("\"'`".includes(char)) quote = char;
    else if ("([{".includes(char)) depth++;
    else if (")]}".includes(char)) depth--;
    else if (char === "," && depth === 0) return args.slice(0, i);
  }
  return args;
};

// The comment directly above a position, shortened to its first sentence
const summaryAbove = (original, position) => {
  const above = original.slice(0, original.lastIndexOf("\n", position - 1) + 1).trimEnd();
  const block = /\/\*((?:(?!\*\/)[\s\S])*)\*\/$/.exec(above);
  let text = block?.[1];
  if (text === undefined) {
    const lines = above.split("\n");
    const firstOther = lines.findLastIndex((line) => !line.trim().startsWith("//"));
    text = lines.slice(firstOther + 1).map((line) => line.trim().replace(/^\/+/, "")).join("\n");
  }
  // A blank line between the comment and the declaration means the comment is about something else
  if (/\n\s*\n\s*$/.test(original.slice(0, original.lastIndexOf("\n", position - 1) + 1))) return "";

  text = text
    .replace(/^\s*\*+/gm, "")
    .replace(/^\s*@ts-.*$/gm, "") // compiler instructions say nothing about the purpose
    // A line that starts with a capital letter is a new sentence, also without a full stop before it
    .replace(/([^\s.!?:,])[ ]*\n\s*(?=\p{Lu})/gu, "$1. ")
    .replace(/\s+/g, " ")
    .replace(/^[\s*]+|\s+$/g, "");
  // A full stop after a number doesn't end a sentence: "2. vaihe"
  const sentence = /^.{15,}?(?<!\d)[.!?](?= |$)/.exec(text)?.[0] ?? text;
  const short = sentence.length <= SUMMARY_LENGTH
    ? sentence
    : sentence.slice(0, sentence.lastIndexOf(" ", SUMMARY_LENGTH)) + "…";
  return short.replace(/[.:]$/, "");
};

// ---------- routes.md ----------

// Route prefixes by plugin name, from registerRoutes.ts
const readPrefixes = () => {
  const code = blankComments(read(BACKEND + "routes/registerRoutes.ts"));
  const calls = code.matchAll(/register\((\w+)(?:,\s*\{\s*prefix:\s*["']([^"']*)["'])?/g);
  return new Map([...calls].map(([, plugin, prefix]) => [plugin, prefix ?? ""]));
};

// Every route the backend registers: { method, url, auth, file }
const readRoutes = (files) => {
  const prefixes = readPrefixes();
  const routes = [];
  for (const file of files.filter((f) => f.startsWith(BACKEND + "routes/"))) {
    const code = blankComments(read(file));
    const plugins = [...code.matchAll(/export const (\w+) = async \(fastify/g)];
    const pattern = /fastify\.(get|post|put|patch|delete)(?:<[^(]*>)?\(\s*["'`]([^"'`]+)["'`]\s*,\s*/g;

    for (const match of code.matchAll(pattern)) {
      const plugin = plugins.findLast((p) => p.index < match.index)?.[1];
      if (!prefixes.has(plugin)) continue; // not registered, so not reachable
      const optionsStart = match.index + match[0].length;
      const options = code[optionsStart] === "{" ? insideBrackets(code, optionsStart) : "";
      let auth = "**public**";
      if (options.includes("verifySession")) auth = /ROLES\.(\w+)/.exec(options)?.[1] ?? "session";
      const url = prefixes.get(plugin) + match[2];
      routes.push({ method: match[1].toUpperCase(), url, auth, file });
    }
  }
  return routes.sort((a, b) => (a.url + a.method < b.url + b.method ? -1 : 1));
};

// Turns a URL into a comparable form where every parameter is ":"
const urlShape = (url) => url.replace(/:\w+/g, ":").replace(/\/$/, "");

// Every request the frontend sends: { method, shape, file }.
// The URL's string parts are joined, and anything between them counts as a parameter:
// backendURI + "/form/" + id + "/signup" -> /form/:/signup
const readRequests = (files) => {
  const requests = [];
  for (const file of files.filter((f) => f.startsWith(FRONTEND) && /\.tsx?$/.test(f))) {
    const code = blankComments(read(file));
    for (const match of code.matchAll(/axios\.(get|post|put|patch|delete)(?:<[^()]*>)?\(|new (EventSource)\(/g)) {
      const url = firstArgument(insideBrackets(code, match.index + match[0].length - 1));
      const literals = [...url.matchAll(/"([^"]*)"|'([^']*)'|`([^`]*)`/g)];
      if (literals.length === 0) continue;
      const parts = literals.map((l) => (l[1] ?? l[2] ?? l[3]).replace(/\$\{[^}]*\}/g, ":"));
      const last = literals.at(-1);
      const endsWithParameter = url.slice(last.index + last[0].length).includes("+");
      requests.push({
        method: match[2] ? "GET" : match[1].toUpperCase(),
        shape: urlShape(parts.join(":") + (endsWithParameter ? ":" : "")),
        file,
      });
    }
  }
  return requests;
};

const buildRoutes = (files) => {
  const requests = readRequests(files);
  const routes = readRoutes(files);
  const isFor = (route) => (request) =>
    request.method === route.method && request.shape === urlShape(route.url);

  const rows = routes.map((route) => {
    const callers = requests.filter(isFor(route)).map((r) => `\`${r.file.slice(FRONTEND.length)}\``);
    const file = route.file.slice(BACKEND.length);
    return `| ${route.method} | \`${route.url}\` | ${route.auth} | \`${file}\` | ${callers.join(", ") || "none"} |`;
  });
  const orphans = requests.filter((request) => !routes.some((route) => isFor(route)(request)));

  return [
    "# API routes",
    "",
    `Backend files are in \`${BACKEND}\`, callers in \`${FRONTEND}\`. SuperTokens adds its own`,
    "routes under `/auth`. Public URLs start with `/api` in production; nginx removes it.",
    "",
    "| Method | Path | Login | Backend | Frontend callers |",
    "|---|---|---|---|---|",
    ...rows,
    ...(orphans.length > 0 ? ["", "## Frontend requests without a backend route", ""] : []),
    ...orphans.map((r) => `- ${r.method} \`${r.shape}\` in \`${r.file.slice(FRONTEND.length)}\``),
  ];
};

// ---------- backend.md and frontend.md ----------

// Exported names of a file with the comment above each: [{ name, isType, summary }]
const readExports = (file) => {
  const original = read(file);
  const code = blankComments(original);
  const found = new Map();
  const add = (name, position, isType) => {
    if (!found.has(name)) found.set(name, { name, isType, summary: summaryAbove(original, position) });
  };

  const declaration = /^export (?:default )?(?:async )?(const|let|function|class|type|interface|enum) (\w+)/gm;
  for (const match of code.matchAll(declaration)) {
    add(match[2], match.index, ["type", "interface"].includes(match[1]));
  }
  // "export default Name;" and "export { a, b }": the comment is above the declaration elsewhere
  const names = [...code.matchAll(/^export default (\w+);?\s*$/gm)].map((m) => m[1]);
  for (const list of code.matchAll(/^export \{([^}]*)\}/gm)) {
    names.push(...list[1].split(",").map((n) => n.trim().split(" as ")[0]).filter(Boolean));
  }
  for (const name of names) {
    const at = code.search(new RegExp(`^(?:async )?(?:const|let|function|class) ${name}\\b`, "m"));
    add(name, at === -1 ? 0 : at, false);
  }
  const all = [...found.values()];
  const values = all.filter((e) => !e.isType);
  // Types are only listed for files with nothing else
  return values.length > 0 ? values : all;
};

const describe = ({ name, summary }) => `\`${name}\`` + (summary ? `: ${summary}` : "");

// One list per folder: files, what they export and what it's for
const buildFileList = (files, base) => {
  const lines = [];
  let currentFolder = null;
  const sources = files.filter((f) => f.startsWith(base) && /\.tsx?$/.test(f) && !f.endsWith(".d.ts"));
  const inFolderOrder = sources
    .map((file) => ({ file, folder: path.posix.dirname(file.slice(base.length)) }))
    .sort((a, b) => (a.folder === b.folder ? 0 : a.folder < b.folder ? -1 : 1));

  for (const { file, folder } of inFolderOrder) {
    if (folder !== currentFolder) {
      lines.push("", `## ${folder === "." ? "src" : `src/${folder}`}`, "");
      currentFolder = folder;
    }
    const name = `\`${path.posix.basename(file)}\``;
    const exports = file.endsWith(".test.ts") ? [] : readExports(file);
    if (exports.length === 0) lines.push(`- ${name}`);
    else if (exports.length === 1) lines.push(`- ${name} → ${describe(exports[0])}`);
    else lines.push(`- ${name}`, ...exports.map((e) => `  - ${describe(e)}`));
  }
  return lines;
};

// Table of the environment variables a side reads, and where
const buildEnvTable = (files, base, pattern) => {
  const usedIn = new Map();
  for (const file of files.filter((f) => f.startsWith(base) && /\.tsx?$/.test(f))) {
    for (const [, name] of blankComments(read(file)).matchAll(pattern)) {
      if (!usedIn.has(name)) usedIn.set(name, new Set());
      usedIn.get(name).add(`\`${file.slice(base.length)}\``);
    }
  }
  // Long lists say nothing new, so only the first few files are named
  const list = (set) => [...set].slice(0, 3).join(", ") + (set.size > 3 ? ` and ${set.size - 3} more` : "");
  return [
    "", "## Environment variables", "", "| Name | Read in |", "|---|---|",
    ...[...usedIn].sort(([a], [b]) => (a < b ? -1 : 1)).map(([n, set]) => `| \`${n}\` | ${list(set)} |`),
  ];
};

const intro = (title) => [
  `# ${title}`, "", "File → exported names: purpose, from the comment above each. Search this, don't read it whole.",
];

// Builds the whole index: { file path: content }
export const buildCodeMap = () => {
  const files = listRepoFiles();
  const note = "<!-- Generated by agents/scripts/code-map.mjs. Don't edit by hand. -->";
  const maps = {
    "routes.md": buildRoutes(files),
    "backend.md": [
      ...intro("Backend code map"),
      ...buildFileList(files, BACKEND),
      ...buildEnvTable(files, BACKEND, /\b(?:process\.env|config)\.([A-Z]\w+)/g),
    ],
    "frontend.md": [
      ...intro("Frontend code map"),
      ...buildFileList(files, FRONTEND),
      ...buildEnvTable(files, FRONTEND, /\b(VITE_\w+)/g),
    ],
  };
  return Object.fromEntries(
    Object.entries(maps).map(([name, lines]) => [`${MAP_DIR}/${name}`, [note, "", ...lines, ""].join("\n")]),
  );
};

// Index files whose saved content differs from what the code gives now
export const findStaleMaps = () =>
  Object.entries(buildCodeMap())
    .filter(([file, content]) => !existsSync(path.join(ROOT, file)) || read(file) !== content)
    .map(([file]) => file);

// Runs only when started directly, not when imported by check-docs.mjs
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const stale = findStaleMaps();
  if (process.argv.includes("--check")) {
    if (stale.length > 0) console.error("Out of date: " + stale.join(", "));
    process.exitCode = stale.length > 0 ? 1 : 0;
  } else {
    // Unchanged files aren't rewritten: only their line endings would change, and git would
    // show them as modified
    const maps = buildCodeMap();
    mkdirSync(path.join(ROOT, MAP_DIR), { recursive: true });
    for (const file of stale) writeFileSync(path.join(ROOT, file), maps[file]);
    console.log(stale.length > 0 ? `Updated ${stale.join(", ")}` : "The code map is up to date");
  }
}
