// headersHelper for .mcp.json: Claude Code runs this when it connects to an MCP server, and it
// reads that server's key from .env.claude or .env.agents in the project root.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const FILES = [".env.claude", ".env.agents"];
const KEYS = { github: "GITHUB_MCP_TOKEN" };

// The value of `name` in env file text, without quotes or a trailing comment.
export function readValue(text, name) {
  const line = new RegExp(`^\\s*(?:export\\s+)?${name}[ \\t]*=[ \\t]*(?:"([^"]*)"|'([^']*)'|([^\\s#]*))`, "m");
  const match = text.match(line);
  return match ? match[1] ?? match[2] ?? match[3] : "";
}

// What is wrong with env file text, as fixed sentences that never contain any of its content.
export function diagnose(text, name) {
  if (text.includes("\u0000")) return "saved as UTF-16: save it as UTF-8";
  const value = readValue(text, name);
  if (/^bearer/i.test(value)) return `${name} starts with "Bearer": keep only the token`;
  if (/^(gh[a-z]_|github_pat_)/.test(value)) return `${name} found, looks like a GitHub token`;
  if (value) return `${name} found, but it doesn't start like a GitHub token`;
  if (new RegExp(`^\\s*(export\\s+)?${name}\\b`, "m").test(text)) {
    return `${name} is there, but not as ${name}=value on one line`;
  }
  if (/(gh[a-z]_|github_pat_)\w{20}/.test(text)) return `a token is there under another name`;
  return `no ${name} line`;
}

function check() {
  for (const [server, name] of Object.entries(KEYS)) {
    for (const file of FILES) {
      let result;
      try {
        result = diagnose(readFileSync(file, "utf8"), name);
      } catch (error) {
        result = error.code === "ENOENT" ? "file not found" : `can't read (${error.code})`;
      }
      console.log(`${server}, ${file}: ${result}`);
    }
  }
}

function findKey(name) {
  for (const file of FILES) {
    try {
      const value = readValue(readFileSync(file, "utf8"), name);
      if (value) return value;
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  return "";
}

// Prints only when Claude Code calls it as a helper, so that running the script by hand
// doesn't show the key. An empty result keeps the static headers of .mcp.json.
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  if (process.argv.includes("--check")) {
    check();
    process.exit(0);
  }
  const name = KEYS[process.env.CLAUDE_CODE_MCP_SERVER_NAME];
  const key = name ? findKey(name) : "";
  console.log(JSON.stringify(key ? { Authorization: `Bearer ${key}` } : {}));
}
