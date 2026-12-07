#!/usr/bin/env node
// Version drift lint. package.json is the single version source. Generated
// artifacts must carry it, and every install reference or page title that
// names the design system version must name the current one. Historical
// mentions (CHANGELOG, roadmap entries, research notes) are out of scope.
// Run: node scripts/check-version.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const v = pkg.version;
const errors = [];

for (const file of ["tokens/tokens.json", "assets/manifest.json"]) {
  const got = JSON.parse(readFileSync(join(root, file), "utf8")).version;
  if (got !== v) errors.push(`${file}: version ${got} != ${v}`);
}

// Contexts that must pin the CURRENT version: install refs (#vX.Y.Z),
// "(vX.Y.Z)" headers and "design system vX.Y.Z" titles/footers.
const contexts = [/#v(\d+\.\d+\.\d+)/g, /\(v(\d+\.\d+\.\d+)\)/g, /design system\s*v(\d+\.\d+\.\d+)/gi, /badges:\s*v(\d+\.\d+\.\d+)/gi];
const skipDirs = new Set(["node_modules", ".git", "_site", ".venvs", "research", "assets", ".claude", ".idea", ".vscode"]);
const skipFiles = new Set(["CHANGELOG.md"]);
const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) walk(join(dir, entry.name));
    } else if (/\.(md|html|mjs|txt|svg)$/.test(entry.name) && !skipFiles.has(entry.name)) {
      files.push(join(dir, entry.name));
    }
  }
})(root);

for (const file of files) {
  let src;
  try {
    src = readFileSync(file, "utf8");
  } catch {
    continue; // unreadable (permissions) files are not ours to lint
  }
  for (const re of contexts) {
    for (const m of src.matchAll(re)) {
      if (m[1] !== v) errors.push(`${relative(root, file)}: stale version ${m[1]} (current ${v}) in "${m[0]}"`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`version ok: ${v} consistent across ${files.length} files`);
