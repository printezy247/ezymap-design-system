#!/usr/bin/env node
// Brand consistency validator. Fails (exit 1) on:
//  1. a :root block in docs CSS or the preview pages that defines colour
//     custom properties with hex values outside the token palette (a second
//     palette drifting from tokens.json),
//  2. a presentation of EzyAI or Macro Desk as a live brand (a mention is
//     allowed only when the line also marks it as reference/retired),
//  3. a motion stylesheet without a prefers-reduced-motion block.
// Run: node scripts/validate-brand.mjs
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const hexOf = (v) => (v.match(/#[0-9a-fA-F]{3,8}/g) ?? []).map((h) => h.toLowerCase());
const tokenHex = new Set(
  tokens.color.tokens.flatMap((t) => Object.values(t.value).flatMap(hexOf))
);

const errors = [];

// 1. :root palettes must stay inside the token palette.
const cssFiles = [
  ...readdirSync(join(root, "docs")).filter((f) => f.endsWith(".css")).map((f) => `docs/${f}`),
  ...readdirSync(join(root)).filter((f) => f.endsWith(".html")).map((f) => f),
];
for (const file of cssFiles) {
  const src = readFileSync(join(root, file), "utf8");
  for (const m of src.matchAll(/:root\s*\{([^}]*)\}/g)) {
    for (const h of hexOf(m[1])) {
      if (!tokenHex.has(h)) errors.push(`${file}: :root defines ${h}, not a token colour`);
    }
  }
}

// 2. EzyAI / Macro Desk only as marked reference.
const brandFiles = [
  ...readdirSync(join(root, "docs")).filter((f) => /\.(html|md)$/.test(f)).map((f) => `docs/${f}`),
  ...readdirSync(join(root, "mcp")).filter((f) => /\.(mjs|md)$/.test(f)).map((f) => `mcp/${f}`),
  ...readdirSync(join(root)).filter((f) => /^(preview-.*\.html|README\.md)$/.test(f)),
];
const refMarkers = /reference|retired|not a brand|kept as|preserve|never|only brand|do not introduce/i;
for (const file of brandFiles) {
  let inRefSection = false;
  readFileSync(join(root, file), "utf8").split("\n").forEach((line, i) => {
    // h1-h3 (and md #-###) open or close a context section; h4+ stay inside it.
    if (/^\s*<h[1-3][\s>]|^#{1,3}\s/.test(line)) inRefSection = refMarkers.test(line);
    if (!/EzyAI|Macro Desk/.test(line)) return;
    if (refMarkers.test(line) || inRefSection) return;
    errors.push(`${file}:${i + 1}: EzyAI/Macro Desk used without a reference/retired marker`);
  });
}

// 3. Motion files keep their reduced-motion fallback.
const motionDir = join(root, "assets/motion");
for (const f of readdirSync(motionDir).filter((f) => f.endsWith(".css"))) {
  if (!readFileSync(join(motionDir, f), "utf8").includes("prefers-reduced-motion")) {
    errors.push(`assets/motion/${f}: no prefers-reduced-motion block`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\nbrand: ${errors.length} violation(s)`);
  process.exit(1);
}
console.log(`brand ok: ${cssFiles.length} CSS/HTML files, ${brandFiles.length} brand files, ${readdirSync(motionDir).filter((f) => f.endsWith(".css")).length} motion files`);
