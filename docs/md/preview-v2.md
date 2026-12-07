# EzyMap design system preview v2

> Component and token preview of the EzyMap design system.

Canonical: https://printezy247.github.io/ezymap-design-system/preview-v2.html

![EzyMap]

# Design system v2.7.0 

 EzyMap-only brand. Four new components (LiveBadge, Marquee, Skeleton, GlowCard), spring easings and an agent surface — llms.txt + a zero-dep MCP server — on top of the v2/v3 motion and 3D layers.

 31 components · Apple-inspired language 
 11 products ×4 variants 
 44 product PNGs 
 6 motion layers 
 +2 spring easings 
 MCP server 

 Foundations

## Colour

 Key tokens from tokens/tokens.json — green leads, gold accents, white type on near-black.

 Foundations

## Type & depth

### Type styles

 hero · Clash Display 600
 Professional signals, live.

 section-title · Clash Display 400
 Every call carries entry, stop and targets.

 body · General Sans
 Analysis from a 10-year veteran trader, delivered on Telegram with full transparency.

 price · JetBrains Mono
 2,395.120 +12.35 

 eyebrow / flag
 Live format Sample signal 

### Surfaces, radii, shadows, gradients

 background 

 surface 

 surface-elevated 

 gradient-metal 

 gradient-green 

 gradient-gold 

 radius-lg → 2xl → full 

 Components

## Components

 The 31 components exported by components/bundle.js . Install snippets live in each component README; agent docs in docs/llms.txt .

 Motion · new in v2

## Motion layer

 assets/motion/ezymap-motion.css + motion tokens ( --duration-* , --ease-* , incl. spring easings). Transform/opacity only; everything stops under prefers-reduced-motion . Live demos of every utility: motion playground (./docs/motion.html). Motion studio (./docs/studio.html) for video frames and live scenes.

### ezm-float / ezm-blink / ezm-spin-slow

 ![]

 live dot 

### ezm-shimmer / ezm-pulse-ring / ezm-rise

 rising panel 

### ezm-marquee / animated logo

 ![Animated EzyMap mark]

### ezm-product-lift · ezm-sheen · ezm-live-ping · ezm-dash-flow · v2.3

 ![EzyMap Mini App]

 LIVE 

 Brand · new in v2

## Logo family

 EzyMap gem only — EzyAI and Macro Desk retired. New: animated mark, light app icon, line mark, stacked-on-light.

 Brand · new in v2.3

## Product icons

 One app-icon tile per ready product, from assets/products/ .

 Brand · new in v2.3

## Product variants

 Every product ships four variants — base, animated (float + orbit ring), extrude (3D depth) and glass — as SVG plus a 256px PNG. Macro Bot's animated tile is hand-tuned.

 EzyMap design system v2.7.0 — preview sheet · proprietary
