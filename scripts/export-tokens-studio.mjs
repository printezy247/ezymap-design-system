#!/usr/bin/env node
// Exports tokens/tokens.json to the Tokens Studio for Figma format at
// tokens/tokens.studio.json, so designers can import the palette and styles
// with the Tokens Studio plugin (File → Load from file). Two self-contained
// roots, one per theme: "EzyMap Dark" and "EzyMap Light".
// Values Figma cannot render (media-query breakpoints, CSS easings, multi-layer
// shadows) are exported as type "other" so nothing is silently dropped.
// Run: node scripts/export-tokens-studio.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));

const resolve = (v, theme) => (typeof v === "string" ? v : v[theme]);
const desc = (usage) => (usage ? { description: usage } : {});

// "linear-gradient(135deg, #a8862c 0%, #c9a13a 100%)" → Tokens Studio gradient.
// Anything that does not parse cleanly (radial, var() refs) falls back to "other".
const toGradient = (css) => {
  const m = css.match(/^linear-gradient\(([^)]*(?:\([^)]*\)[^)]*)*)\)$/);
  if (!m) return null;
  const parts = m[1].split(/,(?![^(]*\))/).map((s) => s.trim());
  const angle = parts[0].match(/^(-?[\d.]+)deg$/);
  const stops = (angle ? parts.slice(1) : parts).map((s) => {
    const sm = s.match(/^(#[0-9a-f]{3,8}|rgba?\(.*\))\s+(-?[\d.]+)(%?)$/i);
    if (!sm) return null;
    const pos = Number(sm[2]);
    return { position: sm[3] === "%" ? pos / 100 : pos, color: sm[1], type: "linear" };
  });
  if (stops.some((s) => s === null) || stops.length < 2) return null;
  return { type: "gradient", value: stops };
};

const typeStyles = (theme) => {
  const out = {};
  for (const group of tokens.type.groups) {
    for (const s of group.styles) {
      out[s.name] = {
        type: "typography",
        value: {
          fontFamily: tokens.type.families[group.family].replace(/["]/g, ""),
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          lineHeight: s.lineHeight,
          ...(s.letterSpacing ? { letterSpacing: s.letterSpacing } : {}),
        },
        ...desc(s.usage ?? `Type style "${s.name}" from the ${group.name} group.`),
      };
    }
  }
  return out;
};

const shared = (theme) => ({
  spacing: Object.fromEntries(
    tokens.spacing.tokens.map((t) => [t.name, { type: "dimension", value: t.value, ...desc(t.usage) }])
  ),
  radius: Object.fromEntries(
    tokens.radius.tokens.map((t) => [t.name, { type: "borderRadius", value: t.value, ...desc(t.usage) }])
  ),
  motion: Object.fromEntries(
    tokens.motion.tokens.map((t) => [t.name, { type: "other", value: t.value, ...desc(t.usage) }])
  ),
  breakpoint: Object.fromEntries(
    tokens.breakpoint.tokens.map((t) => [t.name, { type: "other", value: t.value, ...desc(t.usage) }])
  ),
  font: Object.fromEntries(
    Object.entries(tokens.type.families).map(([k, v]) => [k, { type: "fontFamilies", value: v, ...desc(`Font family "${k}".`) }])
  ),
  type: typeStyles(theme),
});

const out = {};
let colours = 0;
let gradients = 0;
let others = 0;
for (const theme of tokens.color.themes) {
  const rootName = `EzyMap ${theme.name}`;
  const colourTokens = {};
  for (const t of tokens.color.tokens) {
    colourTokens[t.name] = { type: "color", value: resolve(t.value, theme.id), ...desc(t.usage) };
    colours++;
  }
  const gradientTokens = {};
  for (const t of tokens.gradient.tokens) {
    const css = resolve(t.value, theme.id);
    const parsed = toGradient(css);
    if (parsed) {
      gradientTokens[t.name] = { ...parsed, ...desc(t.usage) };
      gradients++;
    } else {
      gradientTokens[t.name] = { type: "other", value: css, ...desc(t.usage) };
      others++;
    }
  }
  const shadowTokens = Object.fromEntries(
    tokens.shadow.tokens.map((t) => [t.name, { type: "other", value: resolve(t.value, theme.id), ...desc(`${t.usage} CSS shadow string; apply manually in Figma.`) }])
  );
  others += tokens.shadow.tokens.length;
  out[rootName] = {
    color: colourTokens,
    gradient: gradientTokens,
    shadow: shadowTokens,
    ...shared(theme.id),
  };
}

const file = join(root, "tokens/tokens.studio.json");
writeFileSync(file, `${JSON.stringify(out, null, 2)}\n`);
const counts = {
  roots: Object.keys(out).length,
  colours,
  gradients,
  other: others,
  spacing: tokens.spacing.tokens.length,
  radius: tokens.radius.tokens.length,
  type: Object.keys(out["EzyMap Dark"].type).length,
};
console.log(`studio: ${counts.roots} theme roots · ${counts.colours} colours · ${counts.gradients} gradients · ${counts.type} type styles · ${counts.spacing} spacing · ${counts.radius} radii · ${counts.other} other`);
