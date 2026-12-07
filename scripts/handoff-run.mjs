#!/usr/bin/env node
// Runs one handoff job end to end: validate -> generate -> quality gates ->
// provenance. Output goes to assets/generated/<job-id>/ and every artifact is
// recorded with the agent, token version and gate results that produced it.
// Usage: node scripts/handoff-run.mjs handoff/sample-job.json
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { paletteCheck, planFor, readJson, repoRoot, styleContract, validate } from "./handoff-lib.mjs";

const file = resolve(process.argv[2] ?? join(repoRoot, "handoff/sample-job.json"));
const job = JSON.parse(readFileSync(file, "utf8"));
const schema = readJson("handoff/schema.json");
const errors = validate(job, schema);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const tokens = readJson("tokens/tokens.json");
const theme = job.brand.theme ?? "light";
const val = (name) => {
  const t = tokens.color.tokens.find((c) => c.name === name);
  return typeof t.value === "string" ? t.value : t.value[theme];
};
const outDir = join(repoRoot, "assets/generated", job.id);
mkdirSync(outDir, { recursive: true });
const plan = planFor(job);
const outputs = [];
const gates = {};

const wrap = (text, width) => {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > width) { lines.push(line.trim()); line = w; }
    else line += " " + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function generateImage() {
  const [w, h] = [plan.slot.width, plan.slot.height];
  const lines = wrap(job.request, 44).slice(0, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(job.request)}">
  <rect width="${w}" height="${h}" fill="${val("background")}"/>
  <rect x="0" y="0" width="${w}" height="6" fill="${val("primary")}"/>
  <rect x="0" y="${h - 6}" width="${w}" height="6" fill="${val("accent")}"/>
  <image href="../../3d/turntable/angle-000.png" x="${w - h * 0.62}" y="${h * 0.16}" width="${h * 0.56}" height="${h * 0.56}"/>
  <text x="${w * 0.06}" y="${h * 0.2}" fill="${val("primary")}" font-family="'JetBrains Mono', monospace" font-size="${h * 0.028}" letter-spacing="3">EZYMAP · ${job.kind.toUpperCase()} · v${job.brand.tokenVersion}</text>
${lines.map((l, i) => `  <text x="${w * 0.06}" y="${h * (0.36 + i * 0.1)}" fill="${val("foreground")}" font-family="'Clash Display', 'General Sans', sans-serif" font-size="${h * 0.062}" font-weight="500">${esc(l)}</text>`).join("\n")}
  <text x="${w * 0.06}" y="${h * 0.88}" fill="${val("muted-foreground")}" font-family="'General Sans', sans-serif" font-size="${h * 0.026}">${esc(job.id)} · slot ${w}x${h} · ${esc((job.constraints?.ratio ?? "16/9"))}</text>
</svg>
`;
  const gate = paletteCheck(svg);
  gates.palette = gate;
  if (!gate.ok) return null;
  const out = join(outDir, "hero.svg");
  writeFileSync(out, svg);
  return out;
}

function generatePdf() {
  const layout = job.constraints?.layout ?? "cover";
  const registry = readJson("decks/layouts.json");
  gates.layout = { ok: Boolean(registry.layouts[layout]), layout };
  if (!gates.layout.ok) return null;
  const html = `<!doctype html>
<html lang="en" data-theme="${theme}"><head><meta charset="utf-8"><title>${esc(job.id)}</title>
<link rel="stylesheet" href="../../../tokens/tokens.css"><link rel="stylesheet" href="../../../docs/print.css"></head>
<body><section class="page" data-layout="${layout}">
<p class="eyebrow">EzyMap · handoff · ${job.kind}</p>
<h1>${esc(job.request.slice(0, 80))}</h1>
<p>${esc(job.request)}</p>
<footer><span>${esc(job.id)} · tokens v${job.brand.tokenVersion}</span><span>${esc(layout)}</span></footer>
</section></body></html>
`;
  const htmlPath = join(outDir, "handoff.html");
  writeFileSync(htmlPath, html);
  const pdfPath = join(outDir, "handoff.pdf");
  execFileSync(process.execPath, [join(repoRoot, "scripts/render-pdf.mjs"), htmlPath, pdfPath], { stdio: ["ignore", "ignore", "inherit"] });
  return pdfPath;
}

function generateOffice() {
  const python = join(repoRoot, ".venvs/ezymap-office/bin/python");
  if (!existsSync(python)) {
    gates.officeEnv = { ok: false, reason: "missing .venvs/ezymap-office (python3 -m venv .venvs/ezymap-office && .venvs/ezymap-office/bin/pip install python-pptx)" };
    return null;
  }
  const out = join(outDir, "handoff.pptx");
  execFileSync(python, [join(repoRoot, "scripts/build-pptx.py"), file, out], { stdio: ["ignore", "ignore", "inherit"] });
  gates.officeEnv = { ok: true };
  return out;
}

function generateComic() {
  const sheet = readJson("assets/mascot/canonical/sheet.json");
  const story = job.storyboard ?? [
    { pose: "mascot at the plinth, calm", camera: "front", caption: "The desk gets a face." },
    { pose: "mascot scanning the scene", camera: "three-quarter", caption: "It reads the room." },
    { pose: "mascot locking onto the mark", camera: "side", caption: "It finds the signal." },
    { pose: "mascot settled, mark held", camera: "front", caption: "Then it settles." },
  ];
  const stills = ["angle-000", "angle-045", "angle-090", "angle-135", "angle-180", "angle-225", "angle-270", "angle-315"];
  const contract = styleContract();
  const panels = story.map((shot, i) => ({
    panel: i + 1,
    ...shot,
    still: `../../3d/turntable/${stills[i % stills.length]}.png`,
    prompt: [
      contract,
      `Panel ${i + 1}. Keep invariant: ${sheet.invariant.join("; ")}.`,
      `Change only: pose "${shot.pose}", camera ${shot.camera ?? "front"}.`,
      shot.caption ? `Caption text (export separately, never inside the image): ${shot.caption}` : "",
    ].filter(Boolean).join("\n"),
  }));
  writeFileSync(join(outDir, "storyboard.json"), JSON.stringify({ job: job.id, canonical: sheet.name, panels }, null, 2));
  const html = `<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><title>${esc(job.id)} storyboard</title>
<link rel="stylesheet" href="../../../tokens/tokens.css">
<style>body{margin:0;padding:32px;background:var(--background);color:var(--foreground);font-family:var(--font-sans)}
.strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.panel{border:1px solid var(--border);border-radius:16px;overflow:hidden;background:var(--surface)}
.panel img{display:block;width:100%;height:auto}.panel figcaption{padding:10px 12px;font-size:14px;color:var(--body-text)}
h1{font-family:var(--font-display);font-weight:500}</style></head>
<body><h1>${esc(job.request.slice(0, 70))}</h1>
<div class="strip">${panels.map((p) => `<figure class="panel"><img src="${p.still}" alt="${esc(p.pose)}" width="1200" height="1200"><figcaption>${p.panel}. ${esc(p.caption)}</figcaption></figure>`).join("")}</div></body></html>
`;
  const gate = paletteCheck(html);
  gates.palette = gate;
  if (!gate.ok) return null;
  const out = join(outDir, "strip.html");
  writeFileSync(out, html);
  return out;
}

const generators = { image: generateImage, pdf: generatePdf, office: generateOffice, comic: generateComic };
const out = generators[job.kind]();
if (out) outputs.push(out.replace(repoRoot + "/", ""));

const gateOk = Object.values(gates).every((g) => g.ok);
const provenance = {
  jobId: job.id,
  kind: job.kind,
  status: gateOk && outputs.length ? "done" : "needs_human",
  tokenVersion: job.brand.tokenVersion,
  designSystemVersion: readJson("package.json").version,
  generator: `scripts/handoff-run.mjs (${job.kind})`,
  assets: plan.assets,
  slot: plan.slot,
  gates,
  outputs,
  createdAt: new Date().toISOString(),
};
writeFileSync(join(outDir, "provenance.json"), JSON.stringify(provenance, null, 2));
console.log(`handoff: ${job.id} -> ${provenance.status} (${outputs.length} output, gates ${gateOk ? "pass" : "FAIL"})`);
if (provenance.status !== "done") process.exit(1);
