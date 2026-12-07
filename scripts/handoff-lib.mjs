// Shared helpers for the agent handoff contract: schema validation, plan
// building, prompt snippets, slot sizes and the palette gate. Used by
// scripts/validate-handoff.mjs, scripts/handoff-run.mjs and mcp/server.mjs.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
export const readJson = (p) => JSON.parse(readFileSync(join(repoRoot, p), "utf8"));

/* ---------- minimal JSON Schema (draft 2020-12 subset) ---------- */

const typeOf = (v) =>
  v === null ? "null" : Array.isArray(v) ? "array" : Number.isInteger(v) ? "integer" : typeof v;

function ref(root, r) {
  return r.replace(/^#\//, "").split("/").reduce((node, key) => node?.[key.replace(/~1/g, "/").replace(/~0/g, "~")], root);
}

function check(value, schema, rootSchema, path, errors) {
  if (schema.$ref) return check(value, ref(rootSchema, schema.$ref), rootSchema, path, errors);
  const t = typeOf(value);
  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const matches = allowed.some((a) => a === t || (a === "number" && t === "integer"));
    if (!matches) { errors.push(`${path}: expected ${allowed.join("|")}, got ${t}`); return; }
  }
  if (schema.const !== undefined && value !== schema.const) errors.push(`${path}: must equal "${schema.const}"`);
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${path}: "${value}" not one of ${schema.enum.join(", ")}`);
  if (typeof value === "string") {
    if (schema.minLength != null && value.length < schema.minLength) errors.push(`${path}: shorter than ${schema.minLength}`);
    if (schema.maxLength != null && value.length > schema.maxLength) errors.push(`${path}: longer than ${schema.maxLength}`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errors.push(`${path}: does not match ${schema.pattern}`);
  }
  if (typeof value === "number") {
    if (schema.minimum != null && value < schema.minimum) errors.push(`${path}: below ${schema.minimum}`);
    if (schema.maximum != null && value > schema.maximum) errors.push(`${path}: above ${schema.maximum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems != null && value.length < schema.minItems) errors.push(`${path}: fewer than ${schema.minItems} items`);
    if (schema.maxItems != null && value.length > schema.maxItems) errors.push(`${path}: more than ${schema.maxItems} items`);
    if (schema.items) value.forEach((v, i) => check(v, schema.items, rootSchema, `${path}[${i}]`, errors));
  }
  if (t === "object") {
    for (const key of schema.required ?? []) if (!(key in value)) errors.push(`${path}: missing "${key}"`);
    for (const [key, v] of Object.entries(value)) {
      const sub = schema.properties?.[key];
      if (sub) check(v, sub, rootSchema, `${path}.${key}`, errors);
      else if (schema.additionalProperties === false) errors.push(`${path}: unknown key "${key}"`);
      else if (typeof schema.additionalProperties === "object") check(v, schema.additionalProperties, rootSchema, `${path}.${key}`, errors);
    }
  }
}

export function validate(value, schema) {
  const errors = [];
  check(value, schema, schema, "$", errors);
  return errors;
}

/* ---------- plan building ---------- */

export const RATIO_SIZES = {
  "21/9": [1200, 514],
  "16/9": [1200, 675],
  "16/10": [1200, 750],
  "4/3": [1200, 900],
  "1/1": [1000, 1000],
  "9/16": [720, 1280],
};

export function tokenHexes(theme) {
  const tokens = readJson("tokens/tokens.json");
  const set = new Set();
  for (const t of tokens.color.tokens) {
    const v = typeof t.value === "string" ? t.value : t.value[theme];
    for (const h of v.match(/#[0-9a-fA-F]{3,8}/g) ?? []) set.add(h.toLowerCase());
  }
  return set;
}

// Palette gate: every hex in the file must come from the token palette.
export function paletteCheck(text) {
  const allowed = new Set([...tokenHexes("dark"), ...tokenHexes("light")]);
  const offenders = [...new Set([...text.matchAll(/#[0-9a-fA-F]{3,8}/g)].map((m) => m[0].toLowerCase()))].filter(
    (h) => !allowed.has(h)
  );
  return { ok: offenders.length === 0, offenders };
}

// Frozen style contract prepended to every generation prompt.
export function styleContract() {
  const design = readFileSync(join(repoRoot, "DESIGN.md"), "utf8");
  const section = (n) => design.split(new RegExp(`^## ${n}\\.`, "m"))[1]?.split(/^## \d+\./m)[0]?.trim() ?? "";
  return [
    "EzyMap style contract (from DESIGN.md):",
    section(2).split("\n").filter((l) => l && !l.startsWith("|") && !l.startsWith("---")).join("\n"),
    section(3).split("\n").slice(0, 2).join("\n"),
    section(7).split("\n").slice(0, 12).join("\n"),
  ].join("\n\n");
}

export function promptSnippet(job) {
  const [w, h] = RATIO_SIZES[job.constraints?.ratio ?? "16/9"];
  return [
    styleContract(),
    `\nRequest: ${job.request}`,
    `Output kind: ${job.kind}. Slot: ${w}x${h} (${job.constraints?.ratio ?? "16/9"}).`,
    job.constraints?.colours?.length ? `Colour roles to emphasise: ${job.constraints.colours.join(", ")}.` : "",
    job.assets?.length ? `Reference assets: ${job.assets.join(", ")}.` : "",
  ].filter(Boolean).join("\n");
}

// Manifest-backed resolver: { kind: "logo"|"product"|"motion"|"model", name } -> entries.
export function resolveManifestAssets({ kind, name } = {}) {
  const manifest = readJson("assets/manifest.json");
  const cat = manifest.categories[{ logo: "logos", product: "products", motion: "motion", model: "models" }[kind]];
  if (!cat) return [];
  return name ? cat.filter((h) => h.file.includes(name)) : cat;
}

export function planFor(job, resolveAssets = resolveManifestAssets) {
  const dims = RATIO_SIZES[job.constraints?.ratio ?? "16/9"];
  const assets = (job.assets ?? []).flatMap((id) => {
    const [kind, ...rest] = id.split(":");
    const r = resolveAssets({ kind, name: rest.join(":") });
    return Array.isArray(r) ? r.map((h) => h.file) : [`unresolved ${id}`];
  });
  return {
    jobId: job.id,
    kind: job.kind,
    tokenVersion: job.brand.tokenVersion,
    slot: { ratio: job.constraints?.ratio ?? "16/9", width: dims[0], height: dims[1] },
    assets,
    approval: job.approval,
    generator: {
      image: `node scripts/handoff-run.mjs ${job.id}`,
      pdf: `node scripts/handoff-run.mjs ${job.id}`,
      office: `node scripts/handoff-run.mjs ${job.id}`,
      comic: `node scripts/handoff-run.mjs ${job.id}`,
    }[job.kind],
    prompt: promptSnippet(job),
  };
}
