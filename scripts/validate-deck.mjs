#!/usr/bin/env node
// Validates every deck in decks/ against the locked layout registry
// (decks/layouts.json): unknown data-layout ids, inline SVG <text>, and slot
// images whose data-ratio is not registered for that slot all fail.
// Run: node scripts/validate-deck.mjs [decks-dir]
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const decksDir = join(root, process.argv[2] ?? "decks");
const registry = JSON.parse(readFileSync(join(decksDir, "layouts.json"), "utf8"));

const errors = [];
let checked = 0;
for (const file of readdirSync(decksDir).filter((f) => f.endsWith(".html"))) {
  const src = readFileSync(join(decksDir, file), "utf8");
  checked++;
  for (const m of src.matchAll(/data-layout="([^"]+)"/g)) {
    if (!registry.layouts[m[1]]) errors.push(`${file}: unregistered layout "${m[1]}"`);
  }
  if (/<svg[\s\S]*?<text\b/.test(src)) errors.push(`${file}: SVG <text> (convert text to HTML or paths)`);
  // Slot images: <div data-slot="x"> ... <img data-ratio="r">
  for (const slot of src.matchAll(/data-slot="([^"]+)"[\s\S]*?(?=data-slot="|<\/section>)/g)) {
    const layout = [...src.slice(0, slot.index).matchAll(/data-layout="([^"]+)"/g)].pop()?.[1];
    const allowed = registry.layouts[layout]?.slots?.[slot[1]];
    if (!allowed) { errors.push(`${file}: slot "${slot[1]}" not registered on layout "${layout}"`); continue; }
    for (const img of slot[0].matchAll(/<img\b[^>]*>/g)) {
      const ratio = img[0].match(/data-ratio="([^"]+)"/)?.[1];
      if (!ratio) errors.push(`${file}: image in slot "${slot[1]}" has no data-ratio`);
      else if (!allowed.includes(ratio)) errors.push(`${file}: ratio ${ratio} not allowed in slot "${slot[1]}" (allowed ${allowed.join(", ")})`);
      if (!/\bwidth=/.test(img[0]) || !/\bheight=/.test(img[0])) errors.push(`${file}: image in slot "${slot[1]}" missing width/height`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`deck ok: ${checked} deck(s) against ${Object.keys(registry.layouts).length} registered layouts`);
