# EzyMap v3 refinement plan

Date: 2026-12-07 · Status: proposed · Owner: Jack

Scope: brand consistency, SEO/AEO/GEO, more 3D in web and PDF, and an agent-handoff
dashboard that generates images, PDFs and office files from the design system.

Inputs: audit of this repo (file:line evidence below) and a review of nine reference
repos (section 1). Every borrowed pattern is cited by its source name.

---

## 1. What the nine repos contribute

### 1.1 VoltAgent/awesome-design-md
Curated index of 134 `DESIGN.md` files — plain-markdown design-system docs agents read.
Pattern adopted: **DESIGN.md as agent contract** with a fixed 9-section schema (visual
theme, colours+roles, type table, components+states, layout, elevation, do/don't,
responsive, Agent Prompt Guide). → Phase 1.2, Phase 4.5 (prompt style contract).

### 1.2 andrewyng/openworker
Desktop AI coworker + harness. Patterns adopted: **governance floors** (some actions are
human-only, others earned autonomy), **audit trail with approval provenance**, and a
three-call agent setup. → Phase 4.3 (approval floors), Phase 4.5 (provenance JSON per
generated asset).

### 1.3 langflow-ai/langflow
Visual flow builder that serves flows as APIs. Patterns adopted: **background job mode**
(submit → `job_id` → poll + resumable event log via `Last-Event-ID`), **Human Input**
component as a named branch with timeout fallback, **per-run `tweaks`** overrides.
→ Phase 4.2–4.4.

### 1.4 langchain-ai/langchain
Agent framework. Patterns adopted: **structured handoff payload via `response_format`**
(validate at the boundary), **HumanInTheLoopMiddleware** decisions
`approve | edit | reject | respond` with a `when` predicate per tool. → Phase 4.1, 4.3.

### 1.5 langchain-ai/langgraph
Stateful orchestration. Patterns adopted: **typed job state schema** with an append-only
approval history (checkpointer + `thread_id`), **`interrupt()` + resume**, **RetryPolicy
only on flaky nodes** (image/render), errors route to `needs_human` instead of crashing.
→ Phase 4.4.

### 1.6 LibreChat-AI/LibreChat
Open-source chat platform. Patterns adopted: **compact job rows + activity side panel**,
**background responses** that survive a disconnected client, **presets** per agent role,
**projects** grouping instructions + reference files. → Phase 4.3.

### 1.7 invoke-ai/InvokeAI
Image studio. Patterns adopted: **workflow hidden behind a simple form** (template
pre-binds brand tokens), **projects as one bundle**, **gallery with boards**, model
license/weight shown per asset. → Phase 4.5 (image generator), Phase 4.3 (gallery tab).

### 1.8 op7418/guizang-ppt-skill (AGPL — patterns only, never copy files)
PPT skill. Patterns adopted: **locked layout registry** (`data-layout="Sxx"` validated by
a script before export), **slot-first image rules** (ratio decided before generation),
**single-file HTML deck** with presenter mode and print path, **P0 checklist**.
→ Phase 3.5–3.6, Phase 4.6.

### 1.9 HBAI-Ltd/Toonflow-app
AI short-drama studio. Patterns adopted for the golden mascot pipeline: **canonical
parent asset sheet** (face + 3-view, one outfit) with **derived children** bound as real
generator inputs, **global style paragraph frozen in one file** prepended to every
prompt, **storyboard table** (segment → shots) exported as HTML/PDF, **grid-split** of
one generated sheet into panels. → Phase 4.7.

---

## 2. Audit findings (evidence)

### 2.1 Broken / drift, fix first
| Finding | Evidence |
|---|---|
| `preview-mascot.html` linked from docs but never deployed | `.github/workflows/pages.yml` copies only `preview-v2.html` and `preview-v3.html`; `docs/index.html:79` links `../preview-mascot.html` → 404 on Pages |
| `docs/showcase.css` carries ~50 hardcoded hex values | `#8ade65`, `#d0a84c`, `#1c9a5b80` etc. drift from tokens `#2fbf71` / `#c9a13a` |
| Mascot page invents its own palette | `preview-mascot.html:8` defines `--green:#8ade65 --gold:#d0a84c` in a `:root` block |
| `llms.txt` / `llms-full.txt` are stale | says 35 colours (actual 43), `Components (16)` (actual 31), version pin 2.7.0 |
| No `robots.txt`, `sitemap.xml`, `404.html` on the site | none in `docs/` or deploy assembly |
| Pages root is a meta-refresh redirect with no canonical | `.github/workflows/pages.yml:36` |

### 2.2 SEO/AEO/GEO gaps
- Only 2 of 8 HTML pages have a meta description; no page has `og:*`, `twitter:*`,
  `rel=canonical`, or JSON-LD (`grep application/ld+json` → none).
- 38 of 39 images in `docs/index.html` lack `width`/`height` → CLS risk.
- 80 PNGs vs 1 WebP in `assets/`; the landing shows `desk-preview.png` (large).
- Three render-blocking `@import` font calls inside `tokens.css` (fontshare ×2, Google
  Fonts); only `fonts.googleapis.com` is preconnected.
- Token tables on `docs/index.html` are fetched client-side from `tokens.json` — invisible
  to crawlers and no-JS readers (AEO loss).

### 2.3 3D / PDF state
- Web 3D exists: `mascot.glb` + three.js stage, `Carousel3D`/`Coin3D`/`Parallax3D`,
  CSS 3D utilities in `ezymap-motion-3d.css` / `ezymap-motion-depth.css`.
- No PDF tooling at all. Chrome is installed (`/usr/bin/google-chrome`); no
  `python-pptx`, `python-docx`, `reportlab`, `weasyprint`, `pandoc`.
- 3D decision doc (`docs/3d-pipeline-decision.md`) deliberately keeps SVG canonical and
  defers Spline/Rive. This plan respects that: PDF gets rendered 3D stills + an HTML
  companion, not embedded live 3D.

### 2.4 Agent surface state
- MCP server (`mcp/server.mjs`, zero-dep) exposes 6 read-only tools. No job/handoff
  surface. `assets/manifest.json` has 4 categories, no generated-asset output dir.

---

## 3. Phases

Each phase ships independently. "Verify" is the check to run before moving on.

### Phase 0 — Repair live site (1 day)

Goal: nothing users or crawlers can reach is broken.

0.1 **Deploy the mascot preview.** Add `preview-mascot.html` to the `Assemble site` copy
    step in `pages.yml` (or drop the link if the page is not ready).
    Verify: assemble `_site/` locally; every href in `docs/index.html` resolves.
0.2 **Add `robots.txt`, `sitemap.xml`, `404.html`.** Author once in `docs/`; copy in
    `pages.yml`. Sitemap lists all 10 public pages.
    Verify: `python3 -m http.server` over `_site/`; fetch each URL, all 200.
0.3 **Stop the llms drift.** New `scripts/build-llms.mjs` regenerates `docs/llms.txt`
    and `docs/llms-full.txt` from `tokens.json`, `assets/manifest.json` and the
    component dirs (counts, version, colour lists). Wire into `npm run build`.
    Verify: script output counts equal `tokens.json` counts; run twice, diff empty.
0.4 **Baseline meta.** Give every page a title + description; keep per-page OG work for
    Phase 2.

Exit: Pages build passes, all public links 200, llms counts match sources.

### Phase 1 — Brand consistency system (2–3 days)

Goal: one palette, one agent contract, machine-checked.

1.1 **Token-only page styling.** Replace hardcoded hex in `docs/showcase.css` and the
    `:root` block of `preview-mascot.html` with token vars. CSS chrome uses
    `--primary`/`--accent`; leave GLB/OBJ material colours alone (physical materials
    are a separate, documented exception).
    Verify: `grep -nE '#[0-9a-fA-F]{3,8}' docs/*.css preview-mascot.html` returns only
    documented exceptions.
1.2 **Generate `DESIGN.md`** (awesome-design-md 9-section schema) from `tokens.json` +
    component docs: `scripts/build-design-md.mjs` → root `DESIGN.md`, including a
    Do's/Don'ts section and an "Agent Prompt Guide" with ready prompts for image/PDF/
    office generation. Link it from `llms.txt` and README. This file is the single
    style contract Phase 4 generators read.
    Verify: script emits all 9 sections; `node scripts/validate-brand.mjs` passes.
1.3 **Brand validator** `scripts/validate-brand.mjs`: fails on forbidden brand strings
    (EzyAI/Macro Desk as brands), red used for losses, hex outside the allowlist, new
    motion CSS without a `prefers-reduced-motion` block.
    Verify: introduce one violation on purpose, expect exit 1; revert.
1.4 **Version single-source.** One `scripts/version.mjs` reads `package.json`; README
    badge text, llms files and preview titles are generated or checked. Add drift-lint
    to CI.
    Verify: bump to 2.8.0 locally, all files update, CI green.
1.5 **Site basics:** skip-link, `theme-color`, per-page favicon already OK.
    Verify: tab-focus walkthrough of docs/index.html.

Exit: brand validator green in CI; DESIGN.md live.

### Phase 2 — SEO / AEO / GEO (3–4 days)

Goal: every page is indexable, shareable, and quotable by answer engines.

2.1 **Head generator.** `docs/meta.json` (title, description, ogImage, schema type per
    page) + `scripts/build-meta.mjs` injects between `<!-- meta:start/end -->` markers:
    title, description, canonical, `og:*`, `twitter:card`, JSON-LD
    (`Organization`, `WebSite`, `SoftwareApplication`; `FAQPage` on the index).
    Canonical uses `https://printezy247.github.io/ezymap-design-system/...`.
    Verify: every page has all tags; Rich Results Test passes for the index; OG preview
    renders with `assets/social/banner-og-1200x630.png`.
2.2 **Static token content (AEO).** Pre-render the token swatch/type tables into
    `docs/index.html` at build time (same script pattern as 2.1) instead of fetching
    `tokens.json` in the browser; keep the fetch as progressive enhancement only if
    still needed.
    Verify: load page with JS disabled — colour, type, spacing tables present in HTML.
2.3 **Sitemap from page registry.** `scripts/build-meta.mjs` also emits
    `docs/sitemap.xml` (lastmod from git log per file) and `robots.txt` pointing to it.
    Verify: XML validates; entry count equals page count.
2.4 **GEO layer.** Ship a `.md` twin per public page (`docs/md/*.md` generated from the
    page or authored), extend `llms.txt` to list them, keep `llms-full.txt` generated
    (0.3). Add a glossary page `docs/glossary.html` (entity definitions: EzyMap, tokens,
    Macro Bot, mascot) with `DefinedTerm` JSON-LD.
    Verify: each llms.txt path resolves; glossary has valid schema.
2.5 **Redirect hardening.** Root `index.html` keeps the meta refresh but gains a
    canonical to `/docs/` and a visible `<a>` fallback.
2.6 **Perf budget.** Add `width`/`height` to every `<img>`; `loading="lazy"` below the
    fold; preconnect `api.fontshare.com`; convert the landing's big PNGs (desk preview,
    mascot poster already webp) to WebP with PNG fallback via `<picture>`.
    Verify: Lighthouse (mobile) SEO 100, CLS < 0.1, no render-blocking font warnings
    beyond the three known `@import`s (self-hosting fonts is a later, optional item).

Exit: Lighthouse SEO/A11y ≥ 95 on index, desk, motion; sitemap live; llms tree complete.

### Phase 3 — More 3D and motion in web + PDF (1 week)

Goal: 3D reads as a signature EzyMap surface, and print outputs carry the same depth.

3.1 **`MascotStage` component.** Promote `preview-mascot.html`'s stage into a reusable
    piece (React component + vanilla loader): lazy `import()` of three.js, poster first,
    pause when offscreen or tab hidden, reduced-motion static pose, palette read from
    CSS vars via `getComputedStyle` so the stage follows tokens.
    Verify: poster-only render with WebGL blocked; `prefers-reduced-motion` shows static
    frame; no frame loop when scrolled away (rAF counter).
3.2 **Web 3D showcase section.** Add a "Depth" section to `docs/index.html` composing
    existing pieces: `Carousel3D`, `Coin3D`, `Tilt`, `ezm-cube-3d`, `ezm-orbit-3d` —
    no new dependencies. Document each tile with its class name (playground pattern).
    Verify: reduced-motion pass; no layout shift.
3.3 **3D decision addendum.** Append to `docs/3d-pipeline-decision.md`: mascot stage is
    now a first-class web surface; Spline/Rive stay deferred with explicit triggers
    (interactive mascot moods → Rive; marketing hero product shot → Spline).
3.4 **PDF v1 — print pipeline.** `scripts/render-pdf.mjs`: headless Chrome
    `--headless=new --print-to-pdf --no-pdf-header-footer` over a print stylesheet
    `docs/print.css` (A4, page-break rules, tokens at print-safe contrast, 3D stills
    scaled). Source decks are plain HTML in `decks/`.
    Verify: PDF generated for a one-page brand sheet; fonts embedded; page count stable.
3.5 **3D in PDF — rendered stills.** Honest constraint: PDF cannot reliably carry live
    3D. Ship depth as:
    a) turntable stills of `mascot.glb` (4–8 angles) captured once with Chrome headless
       screenshot over a `?angle=` parameter added to the mascot stage, saved to
       `assets/3d/turntable/`;
    b) SVG extrusion illustrations (existing `-extrude` pipeline) for diagrams;
    c) every PDF links to the interactive HTML 3D page.
    Verify: stills consistent framing (same camera distance); print proof shows no banding.
3.6 **Single-file HTML deck.** `decks/deck.html` template + `scripts/validate-deck.mjs`:
    slides declare `data-layout` from a locked registry; validator rejects unknown
    layouts, SVG `<text>`, and images outside registered slot ratios (guizang patterns,
    re-implemented — their license is AGPL, do not copy files). Deck prints to PDF via
    3.4.
    Verify: validator catches a planted bad layout; deck prints with correct breaks.

Exit: `npm run pdf` produces a brand deck from HTML with 3D stills; MascotStage used on
docs index.

### Phase 4 — Agent handoff dashboard (1–2 weeks)

Goal: a human composes a request, an agent pipeline returns brand-consistent images,
PDFs, office files and mascot comic pages — with approval gates and provenance.

4.1 **Handoff contract** `handoff/schema.json`:
    `{ request, kind: image|pdf|office|comic, brand: { tokenVersion }, assets: [ids],
    constraints: { ratio, layout, colours }, approval: { floors }, meta }`.
    Validated at submit (langchain `response_format` pattern; reject at boundary).
    Verify: `node scripts/validate-handoff.mjs` accepts the sample, rejects a bad ratio.
4.2 **MCP surface.** Extend `mcp/server.mjs` (zero-dep) with
    `ezymap_handoff_validate` and `ezymap_handoff_plan` — plan resolves assets through
    the manifest and returns the prompt snippet built from `DESIGN.md` + token values.
    Verify: MCP inspector round-trip; plan references only manifest files.
4.3 **Dashboard page** `docs/handoff.html` (+ `.css`/`.js`): request form (LibreChat
    presets per kind, Langflow `tweaks`-style overrides), job list with compact rows and
    an activity side panel, approve/edit/reject buttons, gallery tab, audit trail view.
    v1 storage is a local `jobs.json` the page reads/writes (no server); the UI speaks
    the background-mode shape (`job_id` + status + event log) so a server can drop in
    later. Hard floors (openworker): token-schema edits and Pages publish are always
    human-approved; drafts may auto-run.
    Verify: submit → row appears → approve → status advances; reload persists.
4.4 **Job state machine** documented in `handoff/README.md`, mirrors LangGraph: statuses
    `queued → running → awaiting_approval → done | failed | needs_human`; approval
    history is append-only; retries only on render/image nodes, max 3, then
    `needs_human`. Implementation v1 is the page's job store; upgrade path: SSE +
    `Last-Event-ID` (langflow background pattern).
    Verify: planted failure lands in `needs_human`, not a crash; history retains every
    transition.
4.5 **Generators** (each validates then writes provenance JSON beside the output under
    `assets/generated/<job-id>/`):
    - **image** — prompt = DESIGN.md style contract + brand token values + reference
      asset from the manifest; slot ratio from the handoff schema (guizang slot-first).
    - **pdf** — Phase 3.4 pipeline with the deck layout validator as a gate.
    - **office** — `.pptx` via a small deck template rendered by a Python venv
      (`~/.venvs/ezymap-office`, `python-pptx`); brand master (palette, type) generated
      from tokens. `.docx` (python-docx) only when requested — same venv, later.
    - **comic** — 4.7.
    Verify each generator end-to-end on one sample job; provenance records agent,
    token version, assets, and decision outcome.
4.6 **Quality gates.** Gate chain before any "done": brand validator → deck validator →
    image slot/ratio check → palette sample check (generated image's dominant colours
    within token tolerance, report-only at first). Publish requires approval.
    Verify: one deliberately off-palette output is flagged, not silently shipped.
4.7 **Golden mascot comic pipeline.** Canonical parent sheet in
    `assets/mascot/canonical/` (face + 3-view, one outfit; Toonflow `assetDesign`
    pattern); derived variants as children (contributor decides which variants exist —
    see open questions). Storyboard JSON (`segment → shots → panel`) exported to HTML/
    PDF via Phase 3.6; prompt builder always prepends the frozen global style paragraph
    from DESIGN.md; optional grid-split helper for one generated sheet.
    Verify: two consecutive panels share identical identity anchors (prompt diff shows
    only shot fields change).

Exit: full loop — request → plan → approval → generated image/PDF/ppt with provenance —
runs from `docs/handoff.html`.

### Phase 5 — Release integrity (2 days, recurring)

5.1 CI job `verify.yml`: `npm run build`, `validate-brand`, `validate-deck`,
    `validate-handoff`, llms drift check, link check over `_site/`.
    Verify: workflow green on a branch with one planted violation, red as expected.
5.2 Front-End Checklist audit each release (HTML/CSS/JS/perf/a11y/SEO/security/images).
5.3 CHANGELOG + version bump ritual (1.4 script).
5.4 Lighthouse budget file committed; Pages workflow fails the build if exceeded
    (manual step first, automated later).

Exit: every PR runs the validators; Pages only deploys green builds.

---

## 4. Dependency and honesty notes

- **PDF 3D:** live embedded 3D in PDF is not viable here (no toolchain, poor reader
  support). Rendered turntable stills + SVG depth + linked HTML 3D is the shipped
  answer. Documented in 3.5.
- **Office files:** requires one Python venv (`python-pptx`, later `python-docx`).
  Node stays dependency-free. This is the only new dependency, added lazily when Phase
  4.5 ships.
- **Dashboard server:** v1 is client-side + `jobs.json`. The event shape is chosen so a
  zero-dep Node server can replace the store without changing the UI contract.
- **Fonts:** self-hosting Clash/General Sans would remove two third-party calls; deferred
  as optional (license check first).

## 5. Open questions for Jack

1. Phase 4.7 — which derived mascot variants to define first (night, costume, none)?
2. Phase 4.3 — approve the default floors: token edits and publish human-only, drafts
   auto-run — or stricter?
3. Phase 2.1 — canonical domain: GitHub Pages URL for now, or a custom domain later?
