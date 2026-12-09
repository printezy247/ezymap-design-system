#!/usr/bin/env node
// Release verifier: regenerates the docs-facing artifacts, runs every
// validator, then assembles the Pages site in a temp dir and checks its links.
// Offline and Chrome-free on purpose (assets/ is not rebuilt here; run
// `node scripts/build-assets.mjs` when the asset sources change).
// Run: node scripts/verify.mjs
import { execFileSync } from "node:child_process";
import { cpSync, copyFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const steps = [
  ["tokens", "build-tokens.mjs"],
  ["tokens studio export", "export-tokens-studio.mjs"],
  ["design contract", "build-design-md.mjs"],
  ["meta + static tokens", "build-meta.mjs"],
  ["llms docs", "build-llms.mjs"],
  ["selection guide", "build-selection.mjs"],
  ["site files", "build-site.mjs"],
  ["brand", "validate-brand.mjs"],
  ["deck", "validate-deck.mjs"],
  ["handoff", "validate-handoff.mjs", "handoff/sample-job.json"],
  ["version", "check-version.mjs"],
];
for (const [label, script, ...args] of steps) {
  console.log(`== ${label}`);
  execFileSync(process.execPath, [join(root, "scripts", script), ...args], { cwd: root, stdio: "inherit" });
}

// Assemble the Pages site exactly like .github/workflows/pages.yml, then check links.
const site = mkdtempSync(join(tmpdir(), "ezymap-site-"));
for (const item of ["docs", "tokens", "components", "assets", "decks"]) {
  cpSync(join(root, item), join(site, item), { recursive: true });
}
for (const item of ["preview-v2.html", "preview-v3.html", "preview-mascot.html", "404.html", "sitemap.xml", "robots.txt"]) {
  copyFileSync(join(root, item), join(site, item));
}
console.log("== links");
execFileSync(process.execPath, [join(root, "scripts/check-links.mjs"), site], { cwd: root, stdio: "inherit" });
console.log("verify ok");
