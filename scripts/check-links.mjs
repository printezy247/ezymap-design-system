#!/usr/bin/env node
// Checks that every local href/src in an assembled site directory resolves.
// Usage: node scripts/check-links.mjs _site
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const site = resolve(process.argv[2] ?? "_site");
if (!existsSync(site)) {
  console.error(`missing site dir: ${site} (assemble _site first)`);
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith(".html")) htmlFiles.push(p);
  }
})(site);

let broken = 0;
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let target = m[1];
    if (/^(https?:|mailto:|tel:|data:|#|javascript:)/.test(target) || target.startsWith("//")) continue;
    // Skip JS template fragments like src="../assets/logos/' + l[0] + '"
    if (/['+$]/.test(target)) continue;
    target = target.split("#")[0].split("?")[0];
    if (!target) continue;
    checked++;
    const path = resolve(dirname(file), decodeURIComponent(target));
    const exists = existsSync(path);
    const ok = exists && (!statSync(path).isDirectory() || existsSync(join(path, "index.html")));
    if (!ok) {
      broken++;
      console.error(`broken: ${file.slice(site.length + 1)} -> ${m[1]}`);
    }
  }
}
console.log(`links: ${checked} checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
