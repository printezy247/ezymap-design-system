#!/usr/bin/env node
// Regenerates docs/selection.md (human-readable) from docs/selection.json
// (machine-readable source). The MCP server reads selection.json directly for
// the ezymap_select tool, so both stay in sync from one file.
// Run: node scripts/build-selection.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const sel = readJson("docs/selection.json");

const md = `# EzyMap design system: element selection guide

Answers the one question every consumer has: **"I'm building X, which tokens,
components, assets and motion do I pick?"** Human-readable here, machine-readable
in \`docs/selection.json\` (the source), queryable over MCP via \`ezymap_select\`.
Edit \`docs/selection.json\`, then run \`node scripts/build-selection.mjs\` to
regenerate this file.

## How to choose

1. Find the row for your **surface** below (web page, desk/app UI, Telegram feed,
   social, video, 3D, PDF, deck, chat wallpaper).
2. Take the listed **ground, type, colour roles** first: they define the canvas.
3. Add **components** only if your surface renders in a browser.
4. Add **motion** only for surfaces that move (live UI, video); posters and PDFs
   stay static.
5. Cross-check the hard rules in \`DESIGN.md\` §7, then confirm the pick with
   \`node scripts/manifest.mjs --list\` or the MCP \`ezymap_select\` tool.

## The five invariants (same answer on every surface)

${sel.invariants.map((i) => `- **${i.name}**: ${i.rule}`).join("\n")}

## Surfaces

| Surface id | Surface | Ground | Type | Colour roles | Components | Motion | Assets | Reference |
|---|---|---|---|---|---|---|---|---|
${sel.surfaces
  .map(
    (s) =>
      `| \`${s.id}\` | ${s.label} | ${s.ground.join("; ") || "n/a"} | ${s.type.join("; ") || "n/a"} | ${s.colours.join("; ") || "n/a"} | ${s.components.join(", ") || "none"} | ${s.motion.join(", ") || "none (static)"} | ${s.assets.join("; ") || "none required"} | ${s.references.join(", ")} |`
  )
  .join("\n")}

## Machines: how to query this

- MCP (register \`mcp/server.mjs\`, see \`mcp/README.md\`): \`ezymap_select\` with
  \`{"surface": "video", "need": ["ground", "motion"]}\`, \`ezymap_surfaces\` for the
  list, plus \`ezymap_tokens\` / \`ezymap_components\` / \`ezymap_assets\` /
  \`ezymap_rules\` for the details.
- CLI: \`node scripts/manifest.mjs --list\` (asset catalog) and
  \`docs/selection.json\` (raw decision data).
- Handoff: for generated artifacts (image, pdf, office, comic) a validated job in
  \`handoff/\` resolves assets and gates automatically. \`selection.json\` is for
  picking; handoff is for producing.
`;

writeFileSync(join(root, "docs/selection.md"), md);
console.log(`selection: ${sel.surfaces.length} surfaces, ${sel.invariants.length} invariants -> docs/selection.md`);
