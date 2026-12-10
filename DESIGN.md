# EzyMap design contract (DESIGN.md)

Generated from `tokens/tokens.json` by `scripts/build-design-md.mjs` (v2.7.0).
Read this before generating any EzyMap UI, image, PDF or office file.

## 1. Visual theme and atmosphere

EzyMap is a trading-signal brand for Telegram: precise, calm, premium. Green is the
brand's lead colour, gold is the premium accent, white is the ground and the work
surface. Depth comes from glass, metal gradients and offset-copy 3D, not from noise or
heavy shadows. White (light theme) is the default ground for every surface (pages,
posters, decks, PDFs and signal visuals); the dark theme is reserved for the package's
legacy root defaults.

## 2. Colours and roles

Default ground: **light/white**: set `data-theme="light"` on every new surface. Dark
values still exist under `[data-theme="dark"]` for legacy consumers only; do not use them
for new work. Full list with both themes: `tokens/tokens.json`.

| Token | light value | Role |
|---|---|---|
| `wordmark-ink` | `#0a0c0b` | Ezy lettering, matched to the logo background. |
| `wordmark-accent` | `#0f7a4a` | Map lettering: forest green on white, original gold on dark. |
| `background` | `#ffffff` | White page ground in light mode; near-black in dark mode. |
| `foreground` | `#1d1d1f` | Headings and primary text across the base surfaces. |
| `body-text` | `#3b4540` | Paragraph copy across the base surfaces. |
| `muted-foreground` | `#59645e` | Secondary labels, captions and supporting metadata. |
| `muted-foreground-elevated` | `#56615b` | Secondary labels on raised panels and inputs. |
| `surface` | `#ffffff` | White panels in light mode. Use a hairline or surface-quiet to define groups. |
| `surface-elevated` | `#ebefeb` | Raised panels, hover fills and inputs inside a surface. |
| `card` | `#ffffff` | Card fill (same as surface); pair with gradient-metal for the brushed 3D card. |
| `card-foreground` | `#0a0c0b` | Text on card. |
| `popover` | `#ffffff` | Menus, select dropdowns, the support-chat panel. |
| `popover-foreground` | `#0a0c0b` | Text on popover. |
| `primary` | `#0f7a4a` | EzyMap green: primary action and links. Use semantic tokens for market and feed states. |
| `primary-foreground` | `#ffffff` | Text and icons on primary fills. |
| `primary-glow` | `#0a5c38` | Deep EzyMap green: the dark end of gradient-green and button bevels; large dark-green fills. Never as text on dark grounds (3.6:1); foreground on it reads 4.9:1. |
| `primary-tint` | `rgba(15, 122, 74, 0.10)` | Faint green wash behind chips, selected rows and active tabs. |
| `accent` | `#765919` | Legacy gold accent for brand artwork and premium details; not for focus or actions. |
| `accent-foreground` | `#ffffff` | Text on accent fills. |
| `accent-glow` | `#6e5a1e` | Dark end of gradient-gold; pressed gold. |
| `accent-tint` | `rgba(143, 112, 36, 0.12)` | Faint gold wash behind premium badges and highlighted rows. |
| `secondary` | `#edf0ec` | Secondary fills (tabs, segmented controls). |
| `secondary-foreground` | `#0a0c0b` | Text on secondary. |
| `muted` | `#edf0ec` | Muted fills: skeletons, disabled backgrounds. |
| `destructive` | `#a52828` | Destructive actions and errors, never price direction. Always include a descriptive label. |
| `destructive-foreground` | `#ffffff` | Text on destructive fills. |
| `border` | `rgba(10, 12, 11, 0.12)` | Subtle decorative hairline; use control-border for interactive boundaries. |
| `border-hover` | `rgba(10, 12, 11, 0.22)` | Hairline on hover. |
| `input` | `#748178` | Visible input boundary. Use ring for keyboard focus. |
| `ring` | `#0f7a4a` | Keyboard focus ring, offset for separation from the control. |
| `market-up` | `#0f7a4a` | Price up, winning trade, long. |
| `market-down` | `#765919` | Price down, losing trade, or short. Pair gold with a sign, arrow, or text. |
| `status-neutral` | `#5f6b65` | Neutral status such as breakeven or cancelled. Pair with a label. |
| `status-stop` | `#a52828` | Stop-loss and high risk. Pair with a visible label. |
| `surface-quiet` | `#f5f7f5` | Soft grouping surface for filter bars, demos and inset details. |
| `control-border` | `#748178` | Visible boundaries on interactive controls. |
| `selected-bg` | `#e6f3eb` | Selection fill. Pair with a check, label, or active indicator. |
| `feed-live` | `#0f7a4a` | Live feed with a text label. |
| `feed-delayed` | `#5f6b65` | Delayed feed with text and last-known time. |
| `feed-offline` | `#a52828` | Unavailable feed with text and last-known time if available. |
| `grid-line` | `rgba(15, 122, 74, 0.10)` | Perspective grid floors and HUD grids behind hero objects. Decorative only, never under body text. |
| `frame-line` | `rgba(15, 122, 74, 0.22)` | Decorative frame line in hero and 3D compositions. |
| `holo-edge` | `rgba(15, 122, 74, 0.35)` | Border of the holo card, the one panel per view that holds the key action or checklist. |

Rules: green leads, gold accents at most ~20% of a view. Losses and declines use gold,
never red. `status-stop` red appears only in the SignalFlag "Stopped" state.

## 3. Typography

Families: `display` "Clash Display", "General Sans", system-ui, sans-serif · `sans` "General Sans", system-ui, sans-serif · `mono` "JetBrains Mono", ui-monospace, monospace · `serif` "Instrument Serif", Georgia, serif

| Class | Family | Size / line / weight | Use |
|---|---|---|---|
| `.hero` | display | clamp(2rem, 5vw, 3.75rem) / 1.08 · 500 · -0.022em | Responsive H1 from 32px to 60px at a 16px root. |
| `.hero-mobile` | display | 32px / 1.08 · 500 · -0.022em | h1 below the sm breakpoint. |
| `.section-title` | display | 30px / 1.15 · 500 · -0.01em | h2 section titles (26px on mobile). |
| `.section-title-mobile` | display | 26px / 1.15 · 500 · -0.01em | h2 below sm. |
| `.card-title` | display | 18px / 24px · 500 | Card and modal titles. |
| `.wordmark` | display | 15px / 24px · 500 · -0.025em | Header wordmark beside the mark. |
| `.display-accent` | serif | 30px / 1.15 · 400 · -0.01em | Editorial serif moment inside a display headline. One italic accent per view. |
| `.lead` | sans | 18px / 28px · 400 | Intro paragraph under a section title. |
| `.body` | sans | 16px / 1.625 · 400 | Default paragraph, in body-text. |
| `.body-sm` | sans | 14px / 20px · 400 | The workhorse UI size: card copy, lists, button md. |
| `.button-lg` | sans | 15px / 20px · 600 | Button size lg. |
| `.button-sm` | sans | 13px / 18px · 600 | Button size sm. |
| `.caption` | sans | 12px / 16px · 500 | Meta lines, footnotes. |
| `.label-caps` | sans | 11px / 16px · 700 · 0.16em | Uppercase stat labels in muted-foreground. |
| `.flag` | sans | 11px / 14px · 700 · 0.06em | SignalFlag status text, uppercase. |
| `.eyebrow` | mono | 11px / 16px · 500 · 0.12em | Section eyebrow, uppercase, in primary. |
| `.price` | mono | 14px / 20px · 500 | Prices, levels and counts; tabular-nums. |

## 4. Components and states

Components live in `components/react/`; props are typed in `components/index.d.ts`.

| Component | What it is |
|---|---|
| `Badge` | Generic status pill in five tones and three fills. |
| `Book3D` | A standing book in 3D: a cover plate over a back plate, tilting open on hover. |
| `Button` | A bevelled glass button: `primary` is green glass for the one action the view is for, `outline` is gold glass for the secondary path, and `ghost` is plain text for tertiary links. |
| `Callout` | Callout panel with a left rule: a rule, definition or caution that must not be missed. |
| `CandleStrip` | A mini candlestick chart. Up candles are `market-up` green, down candles `market-down` gold. Candles rise in one after another on mount. |
| `Card` | A brushed-metal panel (`gradient-metal`, `border` hairline, `shadow-glass`) that gives every content block its 3D depth. |
| `CardStack` | An Apple-style 3D deck of glass cards: cards sit front to back, and the front one springs up and rotates toward the viewer on hover, revealing the deck behind it. |
| `Carousel3D` | A slowly rotating 3D ring of glass cards. The ring radius adapts to the item count and the rotation pauses on hover and focus. |
| `ChecklistRow` | Checklist row with a checkbox or a write-in rule. |
| `Coin3D` | A gold coin that spins on its vertical axis; children render on the coin face. |
| `CountUp` | Counts from one value to another on mount with an ease-out cubic. |
| `Cube3D` | A rotating cube with three material facets: brushed metal front, green side, gold side. |
| `CursorSpotlight` | A page-level pointer spotlight: a soft green glow tracks the cursor across the container. The component is an empty positioned div: the glow is its `::before`, driven by `--mx` / `--my`. |
| `DataTable` | Data table with hairline rows, tabular numerals and built-in loading and empty states. |
| `DeltaBadge` | A signed change pill: arrow, sign and number, tinted by direction. |
| `DepthHero` | A painted depth stack: layers sit behind the hero object, each pushed further back, scaled down and faded, so the object reads as floating in space. `Parallax3D` is the pointer-tracked sibling: it writes `--px` / `--py` per layer weight. |
| `Dialog` | Modal dialog on the native `<dialog>` element: focus trap, Escape and backdrop dismissal come from the platform. |
| `EmptyState` | Empty state for lists, tables and filtered views that return nothing. |
| `ErrorState` | Error state with an optional retry action. |
| `ExtrudeText` | Offset-copy extruded type: the display face with stacked colour shadows giving 3D depth. |
| `EzyMapLogo` | The EzyMap gem mark: a faceted diamond (green crown, gold base) carrying a gold rising route line, wrapped in an orbit ring. Full colour: never tint it. |
| `FeedStatus` | A data-feed health pill with a dot and optional latency. |
| `FlipCard` | A card that flips 180 degrees on its Y axis: front to back. |
| `GlowCard` | The premium surface: the brushed-metal card with an animated edge: a breathing green/gold glow (`ezm-glow`) for live or key content, or the rotating conic border beam (`ezm-beam`) for the one hero panel per view. |
| `GridFloor` | A stage made of a perspective grid floor (`grid-line`) and a soft radial glow (`gradient-holo-glow`). It centres one hero object, which reads as standing in 3D space. |
| `HeatGrid` | A market heat map: one tile per instrument, tinted green or gold by the size of the move. |
| `HeroPill` | A dark bevelled pill with a green hairline that sits above the hero headline and carries one live figure and a label. |
| `HudFrame` | A hairline frame with gold corner brackets and mono labels notched into its edges. It is the futuristic wrapper for the one section a reader must not miss. |
| `Input` | Text input with a visible label, a reserved helper line and inline validation. |
| `LiveBadge` | A small status pill: green dot plus label: with an optional expanding ping ring for anything that is genuinely live: prices, running signals, bot status. |
| `Marquee` | A seamless scrolling strip for logos, product names, tickers or partner lists. Children are duplicated internally so the loop never shows a seam. |
| `MaterialFace` | One facet of a 3D object, cut from one of the four EzyMap materials: brushed `metal`, `green`, `gold` or `quiet`. `CornerBracket` is the hairline framing corner used by HUD layouts. |
| `NumberedSteps` | Numbered lesson steps with CSS counters, so printing keeps the numbers. |
| `Orbit3D` | A tilted ring of markers orbiting a centre point, like satellites around the gem. |
| `OrderBook` | A depth ladder: asks above the spread, bids below, each row with a cumulative depth bar. |
| `Parallax3D` | A pointer-driven depth container. It sets `--px` and `--py` (−1 to 1) on the root as the pointer moves; child elements marked `.ezm-parallax-3d__layer` with a `--depth` value move at different rates. |
| `PriceFlash` | A mono price that flashes green when it rises and gold when it falls. |
| `PriceTicker` | A scrolling strip of live prices: symbol, mono value and signed delta, in a bordered band on `surface`. |
| `ProductIcon` | Renders one of the ready-product app-icon tiles from `assets/products/` as an `<img>`. |
| `Reveal` | Wraps children in a div that fades and rises into view the first time it scrolls into the viewport: the JS fallback for browsers without `animation-timeline` support (the CSS-only version is `.ezm-scroll-reveal` in `assets/motion/ezymap-motion-scroll.css`). |
| `RiskMeter` | A half-circle gauge from 0 to 100 with the number in the middle. |
| `Rotator` | A rotating keyword: one word at a time, pure CSS steps track, seamless loop. |
| `SegmentedControl` | Single-select segmented control with radiogroup semantics. |
| `SessionClock` | A 24-hour UTC strip showing which forex sessions are open, with a gold marker for the current time. |
| `SignalFlag` | A status flag for a trading signal: the dot shows the state, pulsing while a trade runs, blinking while it waits for entry and holding still once closed. |
| `Skeleton` | A loading placeholder with the shimmer sweep: one block or a stack of text-line bars. |
| `Sparkline` | An inline trend line with a soft area fill and an end dot. The line draws itself on mount. |
| `StatTile` | A mono data readout on a brushed-metal tile: label, value and an optional delta line. |
| `StudioScene` | The three decorative market scenes from the motion studio, as a component. |
| `Tabs` | Tab strip with roving tabindex and arrow-key navigation. |
| `TextReveal` | Reveal-on-mount text in three modes. |
| `Tilt` | A wrapper that tilts its child in 3D toward the pointer and adds a soft glare that follows the cursor. The trending card treatment for product tiles and key panels. |
| `TradeCard` | A signal card: pair, side, entry, stop loss, take-profit levels and risk-to-reward. |
| `TwinFaceStack` | Two cards set face to face with a gold seam between them: the comparison shape for before / after, rule / counter-example, entry / exit. Each face is a real card with its own border, so nothing is wrapped in a shared container. |
| `VideoStage` | The composition-safe shell for a video frame or a still exported from one. It reserves the platform safe areas as padding, so nothing inside a 9:16 stage can be clipped by a TikTok or Reels caption bar: top 168px, bottom 590px and 64px sides stay clear. 16:9 keeps a 96px margin, 1:1 and 4:5 keep 96px. |

States every interactive element must show: hover, focus-visible (2px ring in
`--ring`), pressed, disabled (50% opacity), loading (Skeleton, not a spinner).

## 5. Layout and grid

Spacing scale: `space-1` 4px · `space-1.5` 6px · `space-2` 8px · `space-2.5` 10px · `space-3` 12px · `space-4` 16px · `space-5` 20px · `space-6` 24px · `space-8` 32px · `space-12` 56px · `space-20` 96px · `control-sm` 40px · `control-md` 44px · `control-lg` 48px
Breakpoints: `bp-sm` 640px · `bp-md` 768px · `bp-lg` 1024px · `bp-xl` 1280px
Max content width: 1120–1320px. Section padding: `--space-20` vertical on docs pages.

## 6. Elevation and depth

Shadows: `shadow-gold` · `shadow-green` · `shadow-elevated` · `shadow-glass` · `shadow-button-primary` · `shadow-card-hover` · `shadow-book` · `shadow-holo`
Gradients: `gradient-hero` · `gradient-metal` · `gradient-gold` · `gradient-green` · `gradient-brand` · `gradient-hero-pill` · `gradient-holo-glow`
Motion tokens: `duration-instant` 100ms · `duration-fast` 200ms · `duration-base` 300ms · `duration-slow` 500ms · `ease-standard` cubic-bezier(0.2, 0, 0, 1) · `ease-emphasized` cubic-bezier(0.3, 0, 0, 1) · `ease-exit` cubic-bezier(0.4, 0, 1, 1) · `duration-xl` 900ms · `ease-spring` cubic-bezier(0.34, 1.56, 0.64, 1) · `ease-spring-snappy` cubic-bezier(0.2, 1.4, 0.4, 1) · `ease-spring-gentle` cubic-bezier(0.33, 1.15, 0.68, 1)
Rules: animate transform and opacity only; every animation needs a
`prefers-reduced-motion: reduce` fallback; hidden states must be gated behind `html.js`.
Radii: `radius-sm` 4px · `radius-md` 6px · `radius-lg` 8px · `radius-button-lg` 10px · `radius-xl` 16px · `radius-2xl` 20px · `radius-3xl` 24px · `radius-full` 9999px

## 7. Do's and Don'ts

Do:
- Use "EzyMap", one word, capital E and M. Macro Bot is a product, not a brand.
- Edit `tokens/tokens.json` and regenerate; never hand-edit generated files.
- Use `data-theme="light"` for white product surfaces.
- Pair every animation with a reduced-motion fallback and a static pose that still reads.
- Keep sample prices and statuses labelled as illustrative.

Don't:
- Introduce EzyAI, Macro Desk or any second brand. EzyAI files are reference only.
- Tint or recolour the full-colour logo.
- Use red for losses, or `status-stop` outside SignalFlag.
- Put two primary Buttons or two animated-edge GlowCards in one view.
- Promise trading returns in copy.
- Use an em dash (—) in any copy. Rewrite around it with a comma, full stop, colon,
parentheses or a line break; this covers titles, captions, alt text and social copy.

## 8. Responsive behaviour

Mobile-first. Below `bp-sm` (640px): single column, hero type falls to `.hero-mobile`
(32px), stages keep a 4/5-ish ratio and controls stay above the fold. Between
`bp-md` and `bp-lg`: two-column grids collapse to one. Never hide content that carries
meaning; collapse it into details/summary instead.

## 9. Choosing elements for a surface

Before generating anything, pick the row for the target surface (web page, desk UI,
Telegram post, social image, video, 3D scene, PDF, office deck, chat assets, email) in
`docs/selection.md` (machine-readable: `docs/selection.json`, MCP tools
`ezymap_surfaces` and `ezymap_select`). It answers which ground, type classes,
colour roles, components, motion and assets apply. Take ground, type and colour roles
first; add components only for browser surfaces and motion only for moving surfaces.

## 10. Agent Prompt Guide

Use these templates verbatim, filling the fields. Never restate the palette in prose
without the hex values, and never invent a colour outside section 2.

**Image (hero / social):** "Create a 1200x630 marketing visual for EzyMap on a
white ground #ffffff. Headline in
#1d1d1f, one green element in
#0f7a4a, at most one gold accent in
#765919. Display type is Clash
Display, body is General Sans. Clean geometry, no stock-photo people, no second brand,
no red unless it is a stopped-signal flag. Leave 10% safe margin."

**PDF page:** "Lay out an A4 page for EzyMap using the print stylesheet. Title in
#1d1d1f, body in
#3b4540, rules and table borders in
rgba(10, 12, 11, 0.12). Accent colour
#765919 only for callouts. Keep one idea per
page, and put the 3D still as a framed image, never as decoration behind text."

**Office deck (.pptx):** "Build slides for EzyMap: white ground, forest-green
(#0f7a4a light theme)
headings and actions, gold only for premium callouts. One action per slide, 44px
minimum hit targets for anything interactive, no clip art."

**Comic panel:** "Draw the EzyMap golden mascot in a single panel. Keep the canonical
sheet's face, proportions and held EzyMap mark identical; change only pose, camera and
background. Palette from section 2. Panel layout per the storyboard JSON. No speech
bubbles with unreadable text; export the text separately."

**Any output:** state the kind, ratio, palette roles, type family and the brand rules
from section 7. Copy never contains an em dash; rewrite the sentence instead. If a generation model cannot guarantee exact hex values, generate and
then correct colours in post to the nearest token.
