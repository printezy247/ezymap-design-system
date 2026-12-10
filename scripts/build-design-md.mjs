#!/usr/bin/env node
// Generates DESIGN.md, the agent-facing design contract: the visual rules an
// agent must follow when it generates UI, images, PDFs or office files for
// EzyMap. Section schema follows the DESIGN.md convention used across agent
// tooling (9 fixed sections, ending in a prompt guide).
// Run: node scripts/build-design-md.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const readJson = (p) => JSON.parse(read(p));

const pkg = readJson("package.json");
const tokens = readJson("tokens/tokens.json");
const defaultTheme = "light"; // white ground is the brand default for all new work
const val = (t, theme = defaultTheme) => (typeof t.value === "string" ? t.value : t.value[theme] ?? t.value[defaultTheme]);
const byName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, val(t)]));

const colorRows = tokens.color.tokens
  .map((t) => `| \`${t.name}\` | \`${val(t)}\` | ${t.usage ?? ""} |`)
  .join("\n");
const typeRows = tokens.type.groups
  .flatMap((g) => g.styles.map((s) => `| \`.${s.name}\` | ${g.family} | ${s.fontSize} / ${s.lineHeight} · ${s.fontWeight}${s.letterSpacing ? ` · ${s.letterSpacing}` : ""} | ${s.usage ?? ""} |`))
  .join("\n");
const spacing = tokens.spacing.tokens.map((t) => `\`${t.name}\` ${t.value}`).join(" · ");
const radii = tokens.radius.tokens.map((t) => `\`${t.name}\` ${t.value}`).join(" · ");
const shadows = tokens.shadow.tokens.map((t) => `\`${t.name}\``).join(" · ");
const gradients = tokens.gradient.tokens.map((t) => `\`${t.name}\``).join(" · ");
const breakpoints = tokens.breakpoint.tokens.map((t) => `\`${t.name}\` ${t.value}`).join(" · ");
const motion = tokens.motion.tokens.map((t) => `\`${t.name}\` ${t.value}`).join(" · ");
const componentDirs = readdirSync(join(root, "components"))
  .filter((d) => existsSync(join(root, "components", d, "README.md")))
  .sort();
const componentLines = componentDirs
  .map((name) => {
    const md = read(`components/${name}/README.md`);
    let fence = false;
    const first = md
      .split("\n")
      .map((l) => l.trim())
      .find((l) => {
        if (l.startsWith("```")) { fence = !fence; return false; }
        return !fence && l && !l.startsWith("#") && !l.startsWith("- ") && !l.startsWith("Vanilla");
      }) ?? "";
    return `| \`${name}\` | ${first.replaceAll("|", "\\|")} |`;
  })
  .join("\n");

const guide = `## 10. Agent Prompt Guide

Use these templates verbatim, filling the fields. Never restate the palette in prose
without the hex values, and never invent a colour outside section 2.

**Image (hero / social):** "Create a 1200x630 marketing visual for EzyMap on a
white ground ${val(tokens.color.tokens.find((t) => t.name === "background"), "light")}. Headline in
${val(tokens.color.tokens.find((t) => t.name === "foreground"), "light")}, one green element in
${val(tokens.color.tokens.find((t) => t.name === "primary"), "light")}, at most one gold accent in
${val(tokens.color.tokens.find((t) => t.name === "accent"), "light")}. Display type is Clash
Display, body is General Sans. Clean geometry, no stock-photo people, no second brand,
no red unless it is a stopped-signal flag. Leave 10% safe margin."

**PDF page:** "Lay out an A4 page for EzyMap using the print stylesheet. Title in
${val(tokens.color.tokens.find((t) => t.name === "foreground"), "light")}, body in
${val(tokens.color.tokens.find((t) => t.name === "body-text"), "light")}, rules and table borders in
${val(tokens.color.tokens.find((t) => t.name === "border"), "light")}. Accent colour
${val(tokens.color.tokens.find((t) => t.name === "accent"), "light")} only for callouts. Keep one idea per
page, and put the 3D still as a framed image, never as decoration behind text."

**Office deck (.pptx):** "Build slides for EzyMap: white ground, forest-green
(${val(tokens.color.tokens.find((t) => t.name === "primary"), "light")} light theme)
headings and actions, gold only for premium callouts. One action per slide, 44px
minimum hit targets for anything interactive, no clip art."

**Comic panel:** "Draw the EzyMap golden mascot in a single panel. Keep the canonical
sheet's face, proportions and held EzyMap mark identical; change only pose, camera and
background. Palette from section 2. Panel layout per the storyboard JSON. No speech
bubbles with unreadable text; export the text separately."

**Any output:** state the kind, ratio, palette roles, type family and the brand rules
from section 7. Copy never contains an em dash; rewrite the sentence instead. If a generation model cannot guarantee exact hex values, generate and
then correct colours in post to the nearest token.`;

const md = `# EzyMap design contract (DESIGN.md)

Generated from \`tokens/tokens.json\` by \`scripts/build-design-md.mjs\` (v${pkg.version}).
Read this before generating any EzyMap UI, image, PDF or office file.

## 1. Visual theme and atmosphere

EzyMap is a trading-signal brand for Telegram: precise, calm, premium. Green is the
brand's lead colour, gold is the premium accent, white is the ground and the work
surface. Depth comes from glass, metal gradients and offset-copy 3D, not from noise or
heavy shadows. White (light theme) is the default ground for every surface (pages,
posters, decks, PDFs and signal visuals); the dark theme is reserved for the package's
legacy root defaults.

## 2. Colours and roles

Default ground: **light/white**: set \`data-theme="light"\` on every new surface. Dark
values still exist under \`[data-theme="dark"]\` for legacy consumers only; do not use them
for new work. Full list with both themes: \`tokens/tokens.json\`.

| Token | light value | Role |
|---|---|---|
${colorRows}

Rules: green leads, gold accents at most ~20% of a view. Losses and declines use gold,
never red. \`status-stop\` red appears only in the SignalFlag "Stopped" state.

## 3. Typography

Families: ${Object.entries(tokens.type.families).map(([k, v]) => `\`${k}\` ${v}`).join(" · ")}

| Class | Family | Size / line / weight | Use |
|---|---|---|---|
${typeRows}

## 4. Components and states

Components live in \`components/react/\`; props are typed in \`components/index.d.ts\`.

| Component | What it is |
|---|---|
${componentLines}

States every interactive element must show: hover, focus-visible (2px ring in
\`--ring\`), pressed, disabled (50% opacity), loading (Skeleton, not a spinner).

## 5. Layout and grid

Spacing scale: ${spacing}
Breakpoints: ${breakpoints}
Max content width: 1120–1320px. Section padding: \`--space-20\` vertical on docs pages.

## 6. Elevation and depth

Shadows: ${shadows}
Gradients: ${gradients}
Motion tokens: ${motion}
Rules: animate transform and opacity only; every animation needs a
\`prefers-reduced-motion: reduce\` fallback; hidden states must be gated behind \`html.js\`.
Radii: ${radii}

## 7. Do's and Don'ts

Do:
- Use "EzyMap", one word, capital E and M. Macro Bot is a product, not a brand.
- Edit \`tokens/tokens.json\` and regenerate; never hand-edit generated files.
- Use \`data-theme="light"\` for white product surfaces.
- Pair every animation with a reduced-motion fallback and a static pose that still reads.
- Keep sample prices and statuses labelled as illustrative.

Don't:
- Introduce EzyAI, Macro Desk or any second brand. EzyAI files are reference only.
- Tint or recolour the full-colour logo.
- Use red for losses, or \`status-stop\` outside SignalFlag.
- Put two primary Buttons or two animated-edge GlowCards in one view.
- Promise trading returns in copy.
- Use an em dash (\u2014) in any copy. Rewrite around it with a comma, full stop, colon,
parentheses or a line break; this covers titles, captions, alt text and social copy.

## 8. Responsive behaviour

Mobile-first. Below \`bp-sm\` (640px): single column, hero type falls to \`.hero-mobile\`
(32px), stages keep a 4/5-ish ratio and controls stay above the fold. Between
\`bp-md\` and \`bp-lg\`: two-column grids collapse to one. Never hide content that carries
meaning; collapse it into details/summary instead.

## 9. Choosing elements for a surface

Before generating anything, pick the row for the target surface (web page, desk UI,
Telegram post, social image, video, 3D scene, PDF, office deck, chat assets, email) in
\`docs/selection.md\` (machine-readable: \`docs/selection.json\`, MCP tools
\`ezymap_surfaces\` and \`ezymap_select\`). It answers which ground, type classes,
colour roles, components, motion and assets apply. Take ground, type and colour roles
first; add components only for browser surfaces and motion only for moving surfaces.

${guide}
`;

writeFileSync(join(root, "DESIGN.md"), md);
console.log(`DESIGN.md: ${tokens.color.tokens.length} colours, ${tokens.type.groups.flatMap((g) => g.styles).length} type styles, ${componentDirs.length} components`);
