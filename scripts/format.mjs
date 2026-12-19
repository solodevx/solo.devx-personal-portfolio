// Formats every project file with Prettier, then removes the empty line Prettier leaves at the end.
// Run it with: npm run format
import { execSync } from "node:child_process";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

// 1. Prettier on everything (it skips what's in .prettierignore)
execSync("npx prettier --write . --log-level warn", { stdio: "inherit" });

// 2. Remove the trailing empty line from the same kinds of files
const SKIP = new Set(["node_modules", ".next", ".git", ".vercel"]);
const SKIP_FILES = new Set(["package-lock.json", "next-env.d.ts", "AGENTS.md"]);
const TYPES = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".ts",
  ".tsx",
  ".css",
  ".json",
  ".md",
  ".html",
  ".yml",
  ".yaml",
]);

let count = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || SKIP_FILES.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (TYPES.has(extname(name))) {
      const text = readFileSync(path, "utf8");
      const trimmed = text.replace(/(\r?\n)+$/, "");
      if (trimmed !== text) {
        writeFileSync(path, trimmed);
        count++;
      }
    }
  }
};
walk(".");
console.log(`Formatted with Prettier and removed the last empty line from ${count} files.`);