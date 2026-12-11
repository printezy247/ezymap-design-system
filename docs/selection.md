# EzyMap design system: element selection guide

Answers the one question every consumer has: **"I'm building X, which tokens,
components, assets and motion do I pick?"** Human-readable here, machine-readable
in `docs/selection.json` (the source), queryable over MCP via `ezymap_select`.
Edit `docs/selection.json`, then run `node scripts/build-selection.mjs` to
regenerate this file.

## How to choose

1. Find the row for your **surface** below (web page, desk/app UI, Telegram feed,
   social, video, 3D, PDF, deck, chat wallpaper).
2. Take the listed **ground, type, colour roles** first: they define the canvas.
3. Add **components** only if your surface renders in a browser.
4. Add **motion** only for surfaces that move (live UI, video); posters and PDFs
   stay static.
5. Cross-check the hard rules in `DESIGN.md` §7, then confirm the pick with
   `node scripts/manifest.mjs --list` or the MCP `ezymap_select` tool.

## The five invariants (same answer on every surface)

- **brand**: EzyMap, one word, capital E and M. Macro Bot is a product, not a brand. Never EzyAI, never Macro Desk as brands.
- **ground**: White ground on every new surface: set data-theme=light (#ffffff background, #1d1d1f foreground). Dark root defaults are legacy only.
- **colour-law**: Green leads; gold is the premium accent at most ~20% of a view; losses and declines use gold with a sign, never red; status-stop red appears only in SignalFlag Stopped.
- **no-em-dash**: Copy never contains an em dash. Rewrite with a comma, full stop, colon, parentheses or a line break.
- **type**: Clash Display headings, General Sans body, JetBrains Mono tabular prices and timestamps, Instrument Serif only for editorial pull quotes.

## Surfaces

| Surface id | Surface | Ground | Type | Colour roles | Components | Motion | Assets | Reference |
|---|---|---|---|---|---|---|---|---|
| `web-page` | Web page (marketing / docs) | light #ffffff; data-theme="light" | .hero display headings; .body copy; .eyebrow mono | primary action and links; accent at most 20% premium callouts; body-text; muted-foreground | Button, Card, GlowCard (one per view), HeroPill, Marquee, EzyMapLogo, Badge (status chips only), DepthHero, TwinFaceStack, MaterialFace | ezm-scroll-reveal, ezm-scroll-stagger, ezm-rise, ezm-blur-in, ezm-underline | assets/logos/ezymap-3d-horizontal-on-light.svg; assets/products/* (product icons) | docs/index.html, docs/brand-brief.md |
| `desk-ui` | Trading desk / live app UI | light #ffffff; data-theme="light" | .price mono tabular for numbers; .label-caps for stat labels | market-up #0f7a4a; market-down #765919 (never red); feed-live / feed-delayed / feed-offline; selected-bg; control-border; ring | PriceTicker, OrderBook, HeatGrid, DeltaBadge, FeedStatus, LiveBadge, SignalFlag, SessionClock, RiskMeter, CandleStrip, StatTile, TradeCard, Skeleton, Badge, Input, Dialog, Tabs, SegmentedControl, EmptyState, ErrorState, DataTable | ezm-live-ping, ezm-tick-up, ezm-tick-down, ezm-progress-ring, ezm-shimmer | none required | docs/desk.html, docs/brand-brief.md, apps/... (ezymap-live control desk, reference project) |
| `telegram-post` | Telegram feed post (static) | light #ffffff on every poster | display headline at least 64px; mono labels at least 12px; label sizes at least 33px on 1:1 card text | primary green accents; accent gold for gold or price themes; market-down = gold with a sign | none | none (static) | assets/logos/ezymap-3d-mark.svg (gem mark); assets/3d/mascot-poster.png; assets/telegram/fomc-mascot-cutout.png | assets/telegram/README.md, docs/telegram-cards.html (bot message cards) |
| `social-image` | Social image (OG / banner) | light #ffffff | Clash Display headline; General Sans body | one green element; at most one gold accent | none | none (static) | assets/social/banner-og-1200x630.png pattern | DESIGN.md section 9 image prompt |
| `video` | Video frame / sequence (16:9 or 9:16) | light stage #ffffff or #f5f7f5 | minimal on-screen type; .price for numbers | green leads; gold accent; keep text outside the capture | HudFrame, GridFloor, CandleStrip (set dressing), VideoStage (frame shell), DepthHero (stage depth), TwinFaceStack (comparison beat) | ezm-scene (studio: stack, scan, relay), ezm-candle-rise, ezm-spotlight, ezm-kenburns, ezm-pan, ezm-parallax, ezm-reveal-3d | assets/3d/ezymap-signal-stack.obj + .mtl; assets/3d/ezymap-range-gate.obj + .mtl; assets/3d/ezymap-set-3-orbit-globe.obj + .mtl; assets/3d/mascot.glb | docs/studio.md (frame links and 30fps capture recipe), video-system 05-templates/ds-elements/README.md (element map, reference project) |
| `3d-scene` | 3D scene (web embed) | light stage; ezm-stage class | n/a | gold mascot body; green accents | Parallax3D, Carousel3D, Coin3D, Tilt, DepthHero, MaterialFace, Cube3D, Orbit3D, FlipCard, Book3D | ezm-3d-turn, ezm-orbit-3d, ezm-float-3d, ezm-parallax-3d, ezm-depth, ezm-spring-in, ezm-beam, ezm-glow | assets/3d/*.obj + .mtl pairs; assets/3d/mascot.glb | docs/studio.md, assets/3d/preview.html |
| `pdf` | PDF page (A4) | light white ground | .section-title 30px; .body copy | accent gold callouts only; border rules | none | none (static) | framed 3D still as an image, never behind text | DESIGN.md section 9 PDF prompt |
| `office-deck` | Office deck (.pptx) | white ground | forest-green #0f7a4a headings | gold only for premium callouts | none | none (static) | assets/products/* 256px PNG renders | DESIGN.md section 9 office prompt |
| `chat-assets` | Chat wallpaper / chat assets | per asset; profile and banner stay light | n/a | gem gold; green orbit | none | none (static) | assets/telegram/banner-telegram-1280x320; assets/telegram/chat-wallpaper-1440x2560 | assets/telegram/README.md |
| `email` | Email / static export | light #ffffff | system-ui fallback stack | inline light-token hexes | none | none (static) | assets/logos/ezymap-3d-horizontal-on-light.svg | docs/brand-brief.md |
| `saas-app` | SaaS app (printezy.money marketing + account) | light #ffffff; .ezm-light scope, data-theme="light" | .hero display headings; .body copy; .price mono for prices and meter readings | primary action and links; accent gold for premium callouts only; destructive for destructive actions; pricing uses accent-foreground on gold | Button, Card, Badge, Input, Dialog, Tabs, DataTable, EmptyState, ErrorState, Skeleton, Marquee (ticker strip), EzyMapLogo | ezm-scroll-reveal, ezm-rise, ezm-underline | assets/logos/ezymap-3d-horizontal-on-light.svg; assets/products/* | docs/index.html, docs/voice.html |
| `worksheet` | Worksheet / print lesson (A4 HTML to PDF) | light white paper; print-color-adjust: exact; A4 210x296mm sections, page-break after | .section-title 30px display; .body 16px copy; .price mono for levels and figures; 11pt print body | primary green rules and step numbers; accent gold for caution callouts and reference levels; status-stop red for hard stops only; grid-line for chart plots | Callout, NumberedSteps, ChecklistRow, HudFrame (decision panel), StatTile (readout), RiskMeter, TradeCard (quote card) | none (static) | framed 3D still as an image, never behind text | docs/index.html#comp-Callout, docs/telegram-cards.html |
| `telegram-card` | Telegram bot message card (text, no CSS) | reader's Telegram theme; structure carries the identity | bold headers, sentence case; monospace level blocks; no display faces | side badge semantics only: long green, short status-stop red, watching gold; no other colour roles | none | none (static) | none required | docs/telegram-cards.html |

## Machines: how to query this

- MCP (register `mcp/server.mjs`, see `mcp/README.md`): `ezymap_select` with
  `{"surface": "video", "need": ["ground", "motion"]}`, `ezymap_surfaces` for the
  list, plus `ezymap_tokens` / `ezymap_components` / `ezymap_assets` /
  `ezymap_rules` for the details.
- CLI: `node scripts/manifest.mjs --list` (asset catalog) and
  `docs/selection.json` (raw decision data).
- Handoff: for generated artifacts (image, pdf, office, comic) a validated job in
  `handoff/` resolves assets and gates automatically. `selection.json` is for
  picking; handoff is for producing.
