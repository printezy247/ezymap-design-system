<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/hero-banner-light.svg">
  <img src="assets/hero-banner-dark.svg" alt="EzyMap design system — tokens, React components and brand assets for the EzyMap trading desk" width="100%">
</picture>

<br><br>

<img src="assets/badges-strip.svg" alt="EzyMap design system badges: v2.7.0 · public repo · proprietary licence · React 18 · Tailwind v4 · 43 colour tokens · 51 components · zero build deps · GitHub Pages">

<br><br>

<a href="#tokens"><img src="assets/nav/tokens.svg" alt="Tokens" height="38"></a>
<a href="#components"><img src="assets/nav/components.svg" alt="Components" height="38"></a>
<a href="#motion"><img src="assets/nav/motion.svg" alt="Motion" height="38"></a>
<a href="#desk"><img src="assets/nav/desk.svg" alt="Desk" height="38"></a>
<a href="#roadmap"><img src="assets/nav/roadmap.svg" alt="Roadmap" height="38"></a>

<br><br>

<img src="assets/stack-ticker.svg" alt="tokens · components · motion · assets · docs · mcp · scripts · research · llms.txt · palette" width="100%">

</div>

<br>

> [!IMPORTANT]
> **Public repository, proprietary licence — not published to npm.** The repo is public so Pages and review work, but everything in it stays © EzyMap under the LICENSE terms; install from the GitHub repo named in `package.json`. The brand name is **EzyMap** — one word, capital E and M — and EzyMap is the only brand; never present EzyAI or Macro Desk as brands. Every price and status in the docs and previews is an illustrative sample, never real market data.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## ⚡ What This Is

The EzyMap design system is the single source of truth for how the EzyMap trading desk looks, moves and speaks: **tokens**, **React components**, a **vanilla bundle**, and the **brand asset family** — all generated from one source, all consistent with one palette.

Everything follows the same shape: **one source of truth** (`tokens/tokens.json`), **generated artifacts** (CSS variables, TypeScript, a Tailwind v4 preset, SVG/PNG assets), and **zero runtime dependencies** — a drop-in script + CSS story that works in React, or without React at all. The same system serves the website, the Telegram channel, the desk previews and the agent surface (`llms.txt` + MCP).

```mermaid
flowchart LR
    SRC[tokens/tokens.json<br/>source of truth] -->|node scripts/build-tokens.mjs| T[Generated tokens]
    T --> TC[tokens.css<br/>CSS variables + type classes]
    T --> TT[tokens.ts<br/>typed tokens]
    T --> TP[tailwind-preset.js<br/>Tailwind v4 preset]
    TC --> BC[components/bundle.css<br/>component styles + motion imports]
    BC --> R[components/react/*.tsx<br/>51 components]
    BC --> V[components/bundle.js<br/>window.EzyMap · no build step]
    R --> D[components/index.d.ts<br/>typed props]
    A[scripts/build-assets.mjs] --> M[assets/ + manifest.json<br/>logos · products · motion · 3D]
    T --> DOC[docs/ + previews<br/>showcase · desk · motion · studio]
    M --> DOC
    AG[agents — llms.txt + MCP] --> R
    AG --> M
    AG --> DOC
```

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🎨 Tokens

<div align="center">

| | Group | Count | What it holds |
|:--:|:--|:--:|:--|
| 🟩 | **Colour** | **43** | 2 themes (dark default, light under `data-theme="light"`): background, surface, primary green, accent gold, market states, border, ring, feed states |
| 🔤 | **Type** | **17 styles · 4 families** | Clash Display (display) · General Sans (sans) · JetBrains Mono (mono) · Instrument Serif (accent) |
| 📐 | **Spacing** | **14** | 4px Tailwind scale `space-1`…`space-20` + `control-sm/md/lg` (40/44/48px) |
| 🟦 | **Radius** | **8** | `radius-sm` 4 → `radius-3xl` 24 · `radius-button-lg` 9999 |
| 🌑 | **Shadow** | **8** | glass, elevated, button-primary, card-hover, book, holo, green, gold |
| 🌈 | **Gradient** | **7** | metal, green, gold, brand (green→gold), hero, hero-pill, holo-glow |
| 🎞️ | **Motion** | **11** | durations `instant/fast/base/slow/xl` · easings standard/emphasized/exit + spring trio |
| 📏 | **Breakpoint** | **4** | `bp-sm` 640 · `bp-md` 768 · `bp-lg` 1024 · `bp-xl` 1280 |

</div>

Every token becomes a CSS variable (`var(--primary)`, `var(--radius-xl)`, `var(--shadow-glass)`, `var(--duration-base)`) and every type style a class (`.hero`, `.section-title`, `.price`, `.eyebrow`). The same values are typed for TypeScript and mapped onto the Tailwind v4 theme.

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/metrics-3d-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/metrics-3d-light.svg">
  <img src="assets/metrics-3d-dark.svg" alt="EzyMap metrics: 43 colour tokens, 17 type styles, 51 React components, 29 logo SVGs" width="100%">
</picture>

</div>

> [!NOTE]
> **All counts above are read from `tokens/tokens.json`, never typed twice.** `node scripts/build-tokens.mjs` regenerates `tokens.css`, `tokens.ts`, `tailwind-preset.js` and `docs/palette.svg` from that one file — if a token is missing, the build fails loudly rather than emitting a partial system.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🧩 Components

The catalog ships **51 components** (`components/react/*.tsx`), each also available in the vanilla bundle (`components/bundle.js` → `window.EzyMap`, needs `window.React`), typed in `components/index.d.ts`, styled by `components/bundle.css`, and documented in `components/<Name>/README.md`.

<div align="center">

| | | |
|:--:|:--:|:--:|
| <img src="assets/icons/ic-core.svg" width="72"><br>**Core UI**<br>16 components | <img src="assets/icons/ic-live.svg" width="72"><br>**Live data & trading**<br>10 components | <img src="assets/icons/ic-trading.svg" width="72"><br>**Risk & gauges**<br>1 component |
| <img src="assets/icons/ic-motion.svg" width="72"><br>**3D & depth**<br>3 components | <img src="assets/icons/ic-brand.svg" width="72"><br>**Product & brand**<br>1 component | <img src="assets/icons/ic-core.svg" width="72"><br>**+ 42 READMEs**<br>per-component docs |

</div>

<br>

<details>
<summary><b>🟩 Core UI</b> &nbsp;—&nbsp; 16 components &nbsp;·&nbsp; <i>everything a desk page is built from</i></summary>

<br>

**Problem** — Every EzyMap surface needs the same primitives: bevelled glass buttons, brushed-metal cards, status flags, the gem mark, hairline frames and loading states. Without a shared set, each page reinvents them and the brand drifts.

**Solution** — `Button` (primary green glass / outline gold glass / ghost), `Card` (`lift` hover, `holo` key panel), `HeroPill`, `SignalFlag` (running · waiting · target · break-even · stopped), `EzyMapLogo` (`animated`, `withWordmark`), `HudFrame`, `StatTile`, `GridFloor`, `Tilt`, `Reveal`, `LiveBadge`, `Skeleton`, `GlowCard` (`glow` / `beam`), `CardStack`, `CursorSpotlight`, `Marquee`.

**Platform** — 🧩 **Both.** React (`components/react/*.tsx`) and vanilla (`window.EzyMap` from `bundle.js`), styled by `bundle.css`, typed in `index.d.ts`. Each ships a README under `components/<Name>/`.

**Free tier** — included in the package, no extra dependency, no build step required for the vanilla path.

</details>

<details>
<summary><b>📈 Live data & trading</b> &nbsp;—&nbsp; 10 components &nbsp;·&nbsp; <i>prices, feeds and market views</i></summary>

<br>

**Problem** — Trading surfaces are data-dense: live prices, depth, sessions, heat maps, candles and feed health all need to read at a glance without breaking the brand.

**Solution** — `PriceTicker` (seamless scrolling strip), `Sparkline`, `DeltaBadge`, `PriceFlash` (flashes green on a rise, gold on a fall), `OrderBook` (depth ladder with cumulative bars), `FeedStatus` (live / delayed / offline with latency), `SessionClock` (24-hour UTC strip), `HeatGrid`, `CandleStrip`, `TradeCard` (entry, stop, targets, risk-to-reward).

**Platform** — 🧩 **Both.** React + vanilla, with `tone="up" | "down"` wired to `market-up` green and `market-down` gold — never red.

**Free tier** — included. All data props are illustrative by contract; real feeds live in the consuming app, not in the components.

</details>

<details>
<summary><b>🛡️ Risk & gauges</b> &nbsp;—&nbsp; 1 component &nbsp;·&nbsp; <i>the risk meter</i></summary>

<br>

**Problem** — Risk must be shown as a number a trader can act on, not a colour. A gauge that is only green/orange/red fails colour-blind users and the brand rule that losses are gold, never red.

**Solution** — `RiskMeter`: a half-circle 0–100 gauge with `role="meter"`, a mono value and a labelled arc. The value is the message; the arc is decoration.

**Platform** — 🧩 **Both.** React + vanilla, `components/RiskMeter/README.md`.

**Free tier** — included.

</details>

<details>
<summary><b>🧊 3D & depth</b> &nbsp;—&nbsp; 3 components &nbsp;·&nbsp; <i>the futuristic layer, in CSS</i></summary>

<br>

**Problem** — The brand brief asks for 3D depth — isometric forms, orbit rings, perspective grids — without a WebGL library, a main-thread compile stall, or a second codepath that most of the audience would fall back from.

**Solution** — `Tilt` (pointer-tracked tilt + cursor glare), `Carousel3D` (rotating ring of glass cards, pauses on hover/focus), `Coin3D` (spinning gold coin), `Parallax3D` (pointer-driven depth container writing `--px`/`--py`). All are CSS `perspective`/`transform3d` — no 3D library.

**Platform** — 🧩 **Both.** React + vanilla. Every animation honours `prefers-reduced-motion`.

**Free tier** — included.

</details>

<details>
<summary><b>💎 Product & brand</b> &nbsp;—&nbsp; 1 component + the asset family &nbsp;·&nbsp; <i>ready-product tiles</i></summary>

<br>

**Problem** — Every ready product (channel, Mini App, gated bot, live ticker, calculators, exchanges & bots, EzyMapPro, ebooks, Macro Bot, crypto, forex) needs an app-icon tile that matches the gem mark — and agents need to resolve the right variant without guessing.

**Solution** — `ProductIcon` renders a tile by `product` + `variant` (`default` / `animated` / `extrude` / `glass`) + `format`, resolving through `assets/manifest.json`. The full family lives in `assets/products/` (45 SVGs, 44 PNGs).

**Platform** — 🧩 **Both.** React + vanilla; `node scripts/manifest.mjs --product pro --variant glass --format png` resolves any asset from the CLI.

**Free tier** — included. The asset manifest is generated, so a listed file always exists.

</details>

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🎞️ Motion

Motion is a foundation, not decoration: every utility ships as plain CSS under `assets/motion/`, honours `prefers-reduced-motion`, and is imported by `components/bundle.css` so one import brings the whole system.

| File | What it holds |
|:--|:--|
| `ezymap-motion.css` | core utilities — float, blink, shimmer, pulse-ring, marquee, rise, spin-slow, kenburns, slide, scale-in, wiggle, aurora, grid-scroll, caret |
| `ezymap-motion-3d.css` | stage, turn, wobble, ring-3d, flip, depth, beam, glow, reveal-3d + stagger, gold-flow |
| `ezymap-motion-scroll.css` | scroll-progress, reveal, zoom, stagger, parallax, hero-out (gated behind `@supports` + reduced-motion) |
| `ezymap-motion-text.css` | words, line, underline, rotator |
| `ezymap-motion-hero.css` | spotlight, parallax, candle-rise, tick-up/down, draw, sparkle |
| `ezymap-motion-product.css` | product-lift, sheen, live-ping, dash-flow, js-reveal |
| `ezymap-motion-depth.css` | depth + 3D utilities (v2.7.0) |
| `ezymap-motion-studio.css` | motion-studio scenes (signal stack, range scan, signal relay) |

> [!NOTE]
> **Every animation has a reduced-motion fallback**, and every hidden state is gated behind `html.js` so no-script content stays visible. `ezymap-hero-pointer.js` feeds `--px`/`--py`/`--mx`/`--my` to hero classes and does nothing under reduced motion.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 📊 Templates & Features

The system ships three consumption surfaces — React, vanilla and CSS-only — plus an agent surface. All counts are read from the code, not typed twice.

<div align="center">

| | Count | Where |
|:--|:--:|:--|
| 🟩 Colour tokens | **43** | `tokens/tokens.json` |
| 🔤 Type styles | **17** | 4 families · 4 groups |
| 📐 Spacing / radius | **14 / 8** | 4px scale |
| 🌑 Shadows / gradients | **8 / 7** | brushed-metal depth |
| 🎞️ Motion tokens | **11** | durations + easings + springs |
| 📏 Breakpoints | **4** | `bp-sm` → `bp-xl` |
| 🧩 React components | **51** | `components/bundle.js` exports |
| 📄 Component READMEs | **26** | `components/<Name>/README.md` |
| 🖼️ Logo SVGs | **29** | `assets/logos/` |
| 🧩 Product icon SVGs / PNGs | **45 / 44** | `assets/products/` · 11 products × 4 variants |
| 🎞️ Motion stylesheets | **8** | `assets/motion/` |
| 🧊 3D models | **5 OBJ+MTL** | `assets/3d/` + `mascot.glb` |
| 📚 Docs files | **19** | `docs/` + previews |
| 🤖 Agent surface | **llms.txt + MCP** | `docs/llms*.txt` · `mcp/server.mjs` |

</div>

> [!NOTE]
> **Every number above is validated, not hand-typed.** Colour/type/spacing/radius/shadow/gradient/motion/breakpoint counts come from `tokens/tokens.json`; component counts from `components/react/index.ts` and `components/index.d.ts`; asset counts from `assets/manifest.json` (generated by `scripts/build-assets.mjs`). If a listed file ever goes missing, `node scripts/manifest.mjs --list` fails — the catalog cannot silently drift.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🖥️ Desk

The docs are a working desk, not slides: every page is a real surface built from the tokens and components, and each one demonstrates a different control pattern.

| Surface | File | Controls it demonstrates |
|:--|:--|:--|
| 🏛️ Showcase | [docs/index.html](docs/index.html) | light-first gallery, theme switch, section navigation |
| 📊 Market overview desk | [docs/desk.html](docs/desk.html) | asset class / signal / order filters, Dark mode button, signal inspector dialog, feed-state specimens |
| 🎞️ Motion playground | [docs/motion.html](docs/motion.html) | every motion utility live, with reduced-motion behaviour |
| 🎬 Motion studio | [docs/studio.html](docs/studio.html) | scene picker, format, frame scrubber, **Open current frame** |
| 🧊 3D viewer | [assets/3d/preview.html](assets/3d/preview.html) | `?model=ezymap-signal-stack&t=2` frozen poses, OBJ/MTL + GLB |
| 👀 Experience preview | [docs/showcase.html](docs/showcase.html) | landing experience |
| 📼 Preview v2 / v3 | [preview-v2.html](preview-v2.html) · [preview-v3.html](preview-v3.html) | v2.7.0 and motion/3D/product previews |
| 🥇 Mascot preview | [preview-mascot.html](preview-mascot.html) | golden mascot 3D landing stage |

### 🎛️ Theme control

The package root supplies **dark defaults** for existing integrations. New public surfaces are **light-first**: set `data-theme="light"` on `html` to opt into the white canvas, forest-green actions and quiet elevation. The desk stores its own preference (`localStorage` `ezymap-desk-theme`) independently of the showcase.

### 🔢 Data control

All prices in the desk are illustrative snapshots in USD. Every data component labels its status — loading, waiting for first quote, empty, delayed, offline, recovered — so a stale value always sits next to its last-known time. Sample data is labelled "Sample signal" / "Live format"; never present it as real market data.

### 🎬 Motion control

Scenes start in a static pose until played. `data-motion="ready"` opts into a loop where the user has allowed motion; omit it for a still. With reduced motion enabled, the studio shows the static pose and disables playback and scrubbing. Video capture uses `studio.html?scene=stack&format=landscape&frame=1200` frame links (0–3999 ms over a four-second cycle).

### 📦 Asset control

`assets/manifest.json` catalogs every logo, product file and motion stylesheet. `node scripts/manifest.mjs` resolves assets from the CLI (`--product`, `--logo`, `--motion`, `--list`). Regenerate everything from source with `node scripts/build-assets.mjs` — never hand-edit generated outputs.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🛡️ Safety

A design system is a safety system: it exists so nobody ships a page that breaks the brand or the accessibility bar. The rules below are the hard rules — the same ones the MCP `ezymap_rules` tool returns to agents.

| Rule | Enforced by |
|:--|:--|
| EzyMap is the only brand. Never present EzyAI or Macro Desk as brands; Macro Bot is an EzyMap product | `AGENTS.md`, `docs/llms.txt`, MCP rules |
| Green leads (`#2fbf71`); gold is the premium accent, at most ~20% of any view | brand brief, tokens |
| Losses and errors use gold, never red. The single red `status-stop` appears only in a SignalFlag reading "Stopped" | tokens, component docs |
| Every animation honours `prefers-reduced-motion`; hidden states are gated behind `html.js` so no-script content stays visible | motion CSS, components |
| One primary Button and one animated-edge GlowCard per view | component READMEs |
| Never promise returns. Real figures use `mono`/`price` with tabular numerals; illustrative data is labelled | `docs/voice.md`, brand brief |
| No emoji in UI, website or marketing headings — Lucide line icons at stroke 1.75 carry meaning | brand book |
| Generated files are never hand-edited: edit the source (`tokens/tokens.json`, scripts) and regenerate | `AGENTS.md`, `docs/llms.txt` |
| Text pairs must pass contrast: `muted-foreground` on `surface-elevated` is 4.25:1 — use it there only at 24px+ | tokens usage notes |

### 🚨 Emergency — a wrong mark, colour or claim shipped

1. **Revert the generated file first**: `git checkout -- tokens/tokens.css tokens/tokens.ts tokens/tailwind-preset.js assets/manifest.json` — they are derived and safe to restore.
2. **Fix the source**: edit `tokens/tokens.json` or the script that generated the asset, then regenerate with `node scripts/build-tokens.mjs` / `node scripts/build-assets.mjs`.
3. **Re-run the three gates**: `node scripts/build-tokens.mjs`, `node scripts/build-assets.mjs`, `node scripts/manifest.mjs --list`.
4. **If a legacy brand appears** (EzyAI, Macro Desk, old money-and-arrow logo), replace it with the current lockup from `assets/logos/` and re-check every page that referenced it.
5. **If a preview shows a stale value**, label it or remove it — an unlabelled number reads as real. Support and brand questions go to Sarah on Telegram (t.me/ezysarah).

### 📜 Rights — fails-closed

- **Proprietary package, `UNLICENSED`.** The repository is public (Pages hosting and review), but the package is not published to npm; all rights reserved under `LICENSE`. Install via the GitHub tag (`github:printezy247/ezymap-design-system#v2.7.0`).
- **Fails closed.** If a token or asset is missing, the build scripts error loudly rather than emitting a partial system. If JS is off, content stays visible (`html.js` gating). If motion is reduced, animations stop at their static poses.
- **One source of truth.** `tokens/tokens.json` is the only file you edit for tokens; `scripts/build-assets.mjs` is the only place hand-tuned SVGs are edited. The MCP `ezymap_rules` tool returns the hard rules so agents cannot silently drift.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🗺️ Roadmap

<div align="center">

<img src="assets/roadmap-orbit.svg" alt="Roadmap orbit: Now v2.7.0, Next light-first previews, Later registry install and theme packs" width="420">

</div>

- [x] **v1.0.0 — initial release** — 34 colour tokens, 8 components, the 3D gem logo set, static showcase
- [x] **v2.0.0 — brand refresh** — EzyMap becomes the only brand; motion tokens + breakpoints; `EzyMapLogo`, `PriceTicker`; asset generator
- [x] **v2.1.0 — type + 3D** — Clash Display / General Sans / JetBrains Mono / Instrument Serif; `Tilt`; extrude/glass/neon/ghost logo variants
- [x] **v2.2.0 — hero motion** — animated logos, 10 motion utilities, `docs/motion.html` playground
- [x] **v2.2.1 — 3D motion pack** — `-3d`, `-scroll`, `-text`, `-hero` stylesheets; hero gold/fintech logos; Macro Bot assets
- [x] **v2.3.0 — product asset family** — 9 products × 4 variants; `Reveal`, `ProductIcon`; `assets/manifest.json` + `manifest.mjs`
- [x] **v2.4.0 — agent surface** — `docs/llms*.txt`, `mcp/server.mjs`, spring tokens, `LiveBadge`, `Marquee`, `Skeleton`, `GlowCard`
- [x] **v2.5.0 — Apple-inspired language** — type/spacing/radius/motion values refreshed
- [x] **v2.6.0 — trading research assets** — `crypto` + `forex` product icons; `CardStack`, `CursorSpotlight`; more motion utilities
- [x] **v2.6.1 — Macro Trader Bot** — fundamental glyph mark + gold/white/black variations
- [x] **v2.7.0 — depth motion pack** — `Carousel3D`, `Coin3D`, `Parallax3D`; `ezymap-motion-depth.css`
- [x] **v2.7.0 — light-first foundations** — white surfaces, `data-theme="light"`, motion studio scenes (signal stack / range scan / signal relay), editable OBJ/MTL models
- [x] **v2.7.0 — live-data components** — `Sparkline`, `DeltaBadge`, `PriceFlash`, `OrderBook`, `RiskMeter`, `TradeCard`, `CandleStrip`, `SessionClock`, `HeatGrid`, `FeedStatus`
- [x] **Unreleased — registry-style install** — a copy-paste install snippet on every component card in the docs playground (from `research/design-systems-2026.md` P1)
- [ ] **Later — versioned theme packs** — alternate token themes as `tokens.themes.json` → generated CSS (research P2)
- [ ] **Later — real-time 3D evaluation** — Spline (web runtime) or Rive (state machines) only if a hero needs real-time 3D; SVG/PNG stays the fallback

```mermaid
gantt
    title Build order — foundations first, then agent surface, then depth
    dateFormat YYYY-MM-DD
    axisFormat %Y-%m
    section Foundations
    v1.0.0 initial release      :done, v1, 2026-01-01, 30d
    v2.0.0 brand refresh        :done, v2, after v1, 40d
    section Agent surface
    v2.4.0 llms + MCP + manifest :done, v24, after v2, 30d
    section Depth & motion
    v2.7.0 depth motion + 3D    :done, v27, after v24, 45d
    section Unreleased
    Light-first foundations      :done, lf, after v27, 30d
    Live-data components         :done, ld, after lf, 20d
    section Later
    Registry-style install       :done, reg, after ld, 30d
    Versioned theme packs        :th, after reg, 25d
```

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🚀 Quickstart

```bash
# install from GitHub, pinned to the v2.7.0 tag
npm install "github:printezy247/ezymap-design-system#v2.7.0"

# 1 · tokens → CSS variables, TypeScript, Tailwind preset, palette.svg
node scripts/build-tokens.mjs

# 2 · assets → SVG variants, PNG renders, manifest.json
node scripts/build-assets.mjs

# 3 · browse the local docs (tokens, components, logos, motion)
npm run docs
```

Use it in CSS, Tailwind v4, or React:

```css
@import "@ezymap/design-system/tokens.css";
@import "@ezymap/design-system/components/bundle.css"; /* includes all motion files */
@config "@ezymap/design-system/tailwind-preset";
```

```tsx
import "@ezymap/design-system/components/bundle.css";
import { Button, Card, SignalFlag } from "@ezymap/design-system/react";

<Card holo eyebrow="Live format" title="Gold">
  <SignalFlag status="running" />
  <Button size="lg">Join Free Channel</Button>
</Card>
```

No React? Load `components/bundle.js` (a classic script that sets `window.EzyMap` and expects `window.React`) — no build step.

### Pages

| Page | File | What it is |
|:--|:--|:--|
| 🏛️ Showcase | [docs/index.html](docs/index.html) | tokens, components, logos, motion — light-first |
| 📊 Market overview | [docs/desk.html](docs/desk.html) | sample session with filters and signal inspector |
| 🎞️ Motion playground | [docs/motion.html](docs/motion.html) | every motion utility, live |
| 🎬 Motion studio | [docs/studio.html](docs/studio.html) | scene capture + 3D orbit |
| 👀 Experience preview | [docs/showcase.html](docs/showcase.html) | landing experience |
| 📼 Preview v2 / v3 | [preview-v2.html](preview-v2.html) · [preview-v3.html](preview-v3.html) | v2.7.0 · motion/3D/product |
| 🥇 Mascot preview | [preview-mascot.html](preview-mascot.html) | golden mascot 3D stage |
| 🧊 3D viewer | [assets/3d/preview.html](assets/3d/preview.html) | OBJ/MTL + GLB models |

<details>
<summary><b>🛠 Verify the install</b></summary>

<br>

```bash
# tokens landed
grep -- "--primary" tokens/tokens.css

# the vanilla bundle exposes the components
node -e "const b = require('./components/bundle.js'); console.log('bundle loads OK')"

# every asset resolves through the manifest
node scripts/manifest.mjs --list | head

# agents can read the system
head -20 docs/llms.txt
```

The MCP server (`mcp/server.mjs`) is zero-dependency and answers `ezymap_summary`, `ezymap_tokens`, `ezymap_components`, `ezymap_motion`, `ezymap_assets` and `ezymap_rules` over stdio — see [mcp/README.md](mcp/README.md).

</details>

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🤝 Contributing

Workflow, component checklist and docs-page recipe: [`CONTRIBUTING.md`](CONTRIBUTING.md). Every pull request uses [the template](.github/PULL_REQUEST_TEMPLATE.md) and must pass `npm run verify` locally (`verify ok`) before a squash merge to `main`.

<img src="assets/divider-flow.svg" alt="" width="100%">

<br>

## 🧱 Repo Map

```
ezymap-design-system/
├── tokens/
│   ├── tokens.json               source of truth — the only file you edit for tokens
│   ├── tokens.css                generated CSS variables + type classes
│   ├── tokens.ts                 generated typed tokens
│   └── tailwind-preset.js        generated Tailwind v4 preset
├── components/
│   ├── react/*.tsx               39 component sources (42 exports)
│   ├── bundle.js                 vanilla bundle — sets window.EzyMap (needs window.React)
│   ├── bundle.css                all component styles + motion imports
│   ├── index.d.ts                typed props for every component
│   └── <Name>/README.md          26 per-component docs
├── assets/
│   ├── logos/                    29 SVGs · 3D gem set, brand lockups, marks
│   ├── products/                 45 SVGs · 44 PNGs — 11 products × 4 variants
│   ├── motion/                   8 stylesheets + hero-pointer.js
│   ├── 3d/                       5 OBJ+MTL pairs · mascot.glb · poster · preview.html
│   ├── telegram/ · social/ · website/ · ambassador/ · imagery/ · illustrations/
│   ├── ezyai-logos/             reference assets for the docs page — not a brand
│   └── manifest.json             generated catalog of every asset
├── docs/
│   ├── index.html                showcase
│   ├── desk.html/.css/.js        market overview desk
│   ├── motion.html               motion playground
│   ├── studio.html/.css/.js + studio.md   motion studio + capture guide
│   ├── showcase.html/.css/.js    experience preview
│   ├── voice.md · brand-brief.md · 3d-pipeline-decision.md · mascot-landing-integration.md
│   ├── llms.txt · llms-full.txt  LLM-readable reference
│   ├── palette.svg               generated palette
│   └── evidence/                 capture evidence
├── scripts/
│   ├── build-tokens.mjs          tokens.json → css/ts/tailwind/palette
│   ├── build-assets.mjs          SVG variants + PNG renders + manifest.json
│   ├── build-macro-logos.mjs · build-mascot-glb.mjs · generate-3d-assets.py · render-telegram-pfp.py
│   └── manifest.mjs              CLI asset resolver
├── mcp/                          server.mjs · README.md
├── research/                     design-systems-2026.md
├── .github/workflows/pages.yml   GitHub Pages deploy (main)
├── preview-v2.html · preview-v3.html · preview-mascot.html · showcase-v2.png
├── AGENTS.md · CHANGELOG.md · LICENSE · package.json · README.md
```

<div align="center">

| | Count |
|:--|:--:|
| 🟩 Colour tokens | **43** |
| 🔤 Type styles | **17** |
| 🧩 React components | **39** files, 42 exports |
| 📄 Component READMEs | **26** |
| 🖼️ Logo SVGs | **29** |
| 🧩 Product icon SVGs / PNGs | **45 / 44** |
| 🎞️ Motion stylesheets | **8** |
| 🧊 3D models | **5** |
| 📚 Docs files | **19** |
| 🤖 Agent surface | **llms.txt + MCP** |

</div>

> [!NOTE]
> The tree above lists only paths that exist in this repo. Generated files (`tokens.css`, `tokens.ts`, `tailwind-preset.js`, `assets/manifest.json`, palette) are outputs — edit their sources and regenerate, never hand-edit them.

<img src="assets/divider-flow.svg" alt="" width="100%">

<div align="center">

<br>

<img src="assets/logos/ezymap-3d-mark.svg" alt="" width="110">

### EzyMap design system

<sub>Tokens · React · Tailwind v4 · vanilla bundle · motion · 3D assets · llms.txt + MCP</sub>

<sub>**Public repo, proprietary licence — not published to npm.** Sample data is illustrative, never real market data. EzyMap is the only brand.</sub>

<sub>UNLICENSED · © EzyMap · [Changelog](CHANGELOG.md)</sub>

<br>

<img src="assets/divider-flow.svg" alt="" width="100%">

</div>
