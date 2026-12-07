# EzyMap design contract (DESIGN.md)

Generated from `tokens/tokens.json` by `scripts/build-design-md.mjs` (v2.7.0).
Read this before generating any EzyMap UI, image, PDF or office file.

## 1. Visual theme and atmosphere

EzyMap is a trading-signal brand for Telegram: precise, calm, premium. Green is the
brand's lead colour, gold is the premium accent, near-black is the stage and white is
the work surface. Depth comes from glass, metal gradients and offset-copy 3D, not from
noise or heavy shadows. Light theme is the default for documentation and product
surfaces; dark theme is for hero stages and signal visuals.

## 2. Colours and roles

Default theme: `dark`. Light values live under `[data-theme="light"]`.
Full list with both themes: `tokens/tokens.json`.

| Token | dark value | Role |
|---|---|---|
| `wordmark-ink` | `#f7faf8` | Ezy lettering, matched to the logo background. |
| `wordmark-accent` | `#e3bd5e` | Map lettering: forest green on white, original gold on dark. |
| `background` | `#0a0c0b` | White page ground in light mode; near-black in dark mode. |
| `foreground` | `#f2f4f2` | Headings and primary text across the base surfaces. |
| `body-text` | `#a8b0ab` | Paragraph copy across the base surfaces. |
| `muted-foreground` | `#7d8681` | Secondary labels, captions and supporting metadata. |
| `muted-foreground-elevated` | `#8a928d` | Secondary labels on raised panels and inputs. |
| `surface` | `#141817` | White panels in light mode. Use a hairline or surface-quiet to define groups. |
| `surface-elevated` | `#1e2321` | Raised panels, hover fills and inputs inside a surface. |
| `card` | `#141817` | Card fill (same as surface); pair with gradient-metal for the brushed 3D card. |
| `card-foreground` | `#f2f4f2` | Text on card. |
| `popover` | `#121514` | Menus, select dropdowns, the support-chat panel. |
| `popover-foreground` | `#f2f4f2` | Text on popover. |
| `primary` | `#2fbf71` | EzyMap green: primary action and links. Use semantic tokens for market and feed states. |
| `primary-foreground` | `#06120c` | Text and icons on primary fills. |
| `primary-glow` | `#0f7a4a` | Deep EzyMap green: the dark end of gradient-green and button bevels; large dark-green fills. Never as text on dark grounds (3.6:1); foreground on it reads 4.9:1. |
| `primary-tint` | `rgba(47, 191, 113, 0.12)` | Faint green wash behind chips, selected rows and active tabs. |
| `accent` | `#c9a13a` | Legacy gold accent for brand artwork and premium details; not for focus or actions. |
| `accent-foreground` | `#100f06` | Text on accent fills. |
| `accent-glow` | `#a8862c` | Dark end of gradient-gold; pressed gold. |
| `accent-tint` | `rgba(201, 161, 58, 0.12)` | Faint gold wash behind premium badges and highlighted rows. |
| `secondary` | `#161a18` | Secondary fills (tabs, segmented controls). |
| `secondary-foreground` | `#f2f4f2` | Text on secondary. |
| `muted` | `#161a18` | Muted fills: skeletons, disabled backgrounds. |
| `destructive` | `#ff8982` | Destructive actions and errors, never price direction. Always include a descriptive label. |
| `destructive-foreground` | `#0a0c0b` | Text on destructive fills. |
| `border` | `rgba(255, 255, 255, 0.09)` | Subtle decorative hairline; use control-border for interactive boundaries. |
| `border-hover` | `rgba(255, 255, 255, 0.16)` | Hairline on hover. |
| `input` | `#727e77` | Visible input boundary. Use ring for keyboard focus. |
| `ring` | `#2fbf71` | Keyboard focus ring, offset for separation from the control. |
| `market-up` | `#2fbf71` | Price up, winning trade, long. |
| `market-down` | `#c9a13a` | Price down, losing trade, or short. Pair gold with a sign, arrow, or text. |
| `status-neutral` | `#8b948f` | Neutral status such as breakeven or cancelled. Pair with a label. |
| `status-stop` | `#ff8982` | Stop-loss and high risk. Pair with a visible label. |
| `surface-quiet` | `#141817` | Soft grouping surface for filter bars, demos and inset details. |
| `control-border` | `#727e77` | Visible boundaries on interactive controls. |
| `selected-bg` | `#162a20` | Selection fill. Pair with a check, label, or active indicator. |
| `feed-live` | `#2fbf71` | Live feed with a text label. |
| `feed-delayed` | `#9da8a0` | Delayed feed with text and last-known time. |
| `feed-offline` | `#ff8982` | Unavailable feed with text and last-known time if available. |
| `grid-line` | `rgba(47, 191, 113, 0.12)` | Perspective grid floors and HUD grids behind hero objects. Decorative only, never under body text. |
| `frame-line` | `rgba(201, 161, 58, 0.22)` | Decorative frame line in hero and 3D compositions. |
| `holo-edge` | `rgba(47, 191, 113, 0.45)` | Border of the holo card, the one panel per view that holds the key action or checklist. |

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
| `Button` | import "@ezymap/design-system/components/bundle.css"; |
| `CandleStrip` | import "@ezymap/design-system/components/bundle.css"; |
| `Card` | import "@ezymap/design-system/components/bundle.css"; |
| `CardStack` | import "@ezymap/design-system/components/bundle.css"; |
| `Carousel3D` | import "@ezymap/design-system/components/bundle.css"; |
| `Coin3D` | import "@ezymap/design-system/components/bundle.css"; |
| `CursorSpotlight` | import "@ezymap/design-system/components/bundle.css"; |
| `DeltaBadge` | import "@ezymap/design-system/components/bundle.css"; |
| `EzyMapLogo` | import "@ezymap/design-system/components/bundle.css"; |
| `FeedStatus` | import "@ezymap/design-system/components/bundle.css"; |
| `GlowCard` | The premium surface: the brushed-metal card with an animated edge — a breathing green/gold glow (`ezm-glow`) for live or key content, or the rotating conic border beam (`ezm-beam`) for the one hero panel per view. |
| `GridFloor` | import "@ezymap/design-system/components/bundle.css"; |
| `HeatGrid` | import "@ezymap/design-system/components/bundle.css"; |
| `HeroPill` | import "@ezymap/design-system/components/bundle.css"; |
| `HudFrame` | import "@ezymap/design-system/components/bundle.css"; |
| `LiveBadge` | A small status pill — green dot plus label — with an optional expanding ping ring for anything that is genuinely live: prices, running signals, bot status. |
| `Marquee` | A seamless scrolling strip for logos, product names, tickers or partner lists. Children are duplicated internally so the loop never shows a seam. |
| `OrderBook` | import "@ezymap/design-system/components/bundle.css"; |
| `Parallax3D` | import "@ezymap/design-system/components/bundle.css"; |
| `PriceFlash` | import "@ezymap/design-system/components/bundle.css"; |
| `PriceTicker` | import "@ezymap/design-system/components/bundle.css"; |
| `ProductIcon` | import "@ezymap/design-system/components/bundle.css"; |
| `Reveal` | import "@ezymap/design-system/components/bundle.css"; |
| `RiskMeter` | import "@ezymap/design-system/components/bundle.css"; |
| `SessionClock` | import "@ezymap/design-system/components/bundle.css"; |
| `SignalFlag` | import "@ezymap/design-system/components/bundle.css"; |
| `Skeleton` | A loading placeholder with the shimmer sweep — one block or a stack of text-line bars. |
| `Sparkline` | import "@ezymap/design-system/components/bundle.css"; |
| `StatTile` | import "@ezymap/design-system/components/bundle.css"; |
| `Tilt` | import "@ezymap/design-system/components/bundle.css"; |
| `TradeCard` | import "@ezymap/design-system/components/bundle.css"; |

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

## 8. Responsive behaviour

Mobile-first. Below `bp-sm` (640px): single column, hero type falls to `.hero-mobile`
(32px), stages keep a 4/5-ish ratio and controls stay above the fold. Between
`bp-md` and `bp-lg`: two-column grids collapse to one. Never hide content that carries
meaning; collapse it into details/summary instead.

## 9. Agent Prompt Guide

Use these templates verbatim, filling the fields. Never restate the palette in prose
without the hex values, and never invent a colour outside section 2.

**Image (hero / social):** "Create a 1200x630 marketing visual for EzyMap. Ground
#0a0c0b, headline in #f2f4f2, one green element in
#2fbf71, at most one gold accent in #c9a13a. Display type is Clash
Display, body is General Sans. Clean geometry, no stock-photo people, no second brand,
no red unless it is a stopped-signal flag. Leave 10% safe margin."

**PDF page:** "Lay out an A4 page for EzyMap using the print stylesheet. Title in
#f2f4f2, body in #a8b0ab, rules and table borders in
rgba(255, 255, 255, 0.09). Accent colour #c9a13a only for callouts. Keep one idea per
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
from section 7. If a generation model cannot guarantee exact hex values, generate and
then correct colours in post to the nearest token.
