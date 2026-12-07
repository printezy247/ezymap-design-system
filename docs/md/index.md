# EzyMap design system

> Tokens, components, motion and logo families for the EzyMap trading desk, all generated from one token source.

Canonical: https://printezy247.github.io/ezymap-design-system/docs/

Landing experience preview → (showcase.html)Golden mascot 3D preview → (../preview-mascot.html)

 ![EzyMap]

 What's new (#whats-new)Colour (#colour)Type (#type)Spacing (#spacing)Radii (#radii)Shadows (#shadows)Components (#components)Motion (#motion)Depth (#depth)Motion studio (studio.html)Products (#products)Logos (#logos)Accessibility (#accessibility)Design kit (design-kit.html)Voice (voice.html)Glossary (glossary.html)Handoff (handoff.html)

 Design system · v2.7.0

# See the move.
Understand the signal.

 Explore the EzyMap trading desk, then see the typography, components and motion behind it.

 Explore the desk → (desk.html)
 Open motion studio (studio.html)
 ![Sample market overview showing instrument prices, daily moves and last updates] (desk.html)

 Principles

## Five rules the system never breaks

 01 
### One brand, one source
 EzyMap is the only brand, and every value starts in tokens/tokens.json . Generated files are never edited by hand.

 02 
### Green leads, gold accents
 Gold never takes focus or actions. Red ( status-stop ) appears only in SignalFlag, always with a label.

 03 
### Calm, precise, premium
 Depth comes from glass, metal gradients and offset-copy 3D — never from noise or heavy shadows.

 04 
### Accessible by default
 Contrast-checked pairs, visible focus rings, reduced-motion fallbacks, and content that stays visible without JS.

 05 
### Honest data
 Every price and status in a mockup is a labelled sample. Returns are never promised.

 The full contract is DESIGN.md · wording is voice and tone (voice.html) · hard rules are in the repository README.

 Overview

## What's new

- White workspace surfaces, forest-green actions and distinct borders for fields and controls.

- A responsive heading scale and tabular prices, with Clash Display, General Sans and JetBrains Mono.

- Three scenes in the motion studio (studio.html), with a scrubber and fixed frames for landscape and vertical video.

- Signal stack and Range gate join the existing mascot, beacon and globe in the interactive 3D viewer (../assets/3d/preview.html).

 Foundations

## Colour

 wordmark-ink #f7faf8 Ezy lettering, matched to the logo background.

 wordmark-accent #e3bd5e Map lettering: forest green on white, original gold on dark.

 background #0a0c0b White page ground in light mode; near-black in dark mode.

 foreground #f2f4f2 Headings and primary text across the base surfaces.

 body-text #a8b0ab Paragraph copy across the base surfaces.

 muted-foreground #7d8681 Secondary labels, captions and supporting metadata.

 muted-foreground-elevated #8a928d Secondary labels on raised panels and inputs.

 surface #141817 White panels in light mode. Use a hairline or surface-quiet to define groups.

 surface-elevated #1e2321 Raised panels, hover fills and inputs inside a surface.

 card #141817 Card fill (same as surface); pair with gradient-metal for the brushed 3D card.

 card-foreground #f2f4f2 Text on card.

 popover #121514 Menus, select dropdowns, the support-chat panel.

 popover-foreground #f2f4f2 Text on popover.

 primary #2fbf71 EzyMap green: primary action and links. Use semantic tokens for market and feed states.

 primary-foreground #06120c Text and icons on primary fills.

 primary-glow #0f7a4a Deep EzyMap green: the dark end of gradient-green and button bevels; large dark-green fills. Never as text on dark grounds (3.6:1); foreground on it reads 4.9:1.

 primary-tint rgba(47, 191, 113, 0.12) Faint green wash behind chips, selected rows and active tabs.

 accent #c9a13a Legacy gold accent for brand artwork and premium details; not for focus or actions.

 accent-foreground #100f06 Text on accent fills.

 accent-glow #a8862c Dark end of gradient-gold; pressed gold.

 accent-tint rgba(201, 161, 58, 0.12) Faint gold wash behind premium badges and highlighted rows.

 secondary #161a18 Secondary fills (tabs, segmented controls).

 secondary-foreground #f2f4f2 Text on secondary.

 muted #161a18 Muted fills: skeletons, disabled backgrounds.

 destructive #ff8982 Destructive actions and errors, never price direction. Always include a descriptive label.

 destructive-foreground #0a0c0b Text on destructive fills.

 border rgba(255, 255, 255, 0.09) Subtle decorative hairline; use control-border for interactive boundaries.

 border-hover rgba(255, 255, 255, 0.16) Hairline on hover.

 input #727e77 Visible input boundary. Use ring for keyboard focus.

 ring #2fbf71 Keyboard focus ring, offset for separation from the control.

 market-up #2fbf71 Price up, winning trade, long.

 market-down #c9a13a Price down, losing trade, or short. Pair gold with a sign, arrow, or text.

 status-neutral #8b948f Neutral status such as breakeven or cancelled. Pair with a label.

 status-stop #ff8982 Stop-loss and high risk. Pair with a visible label.

 surface-quiet #141817 Soft grouping surface for filter bars, demos and inset details.

 control-border #727e77 Visible boundaries on interactive controls.

 selected-bg #162a20 Selection fill. Pair with a check, label, or active indicator.

 feed-live #2fbf71 Live feed with a text label.

 feed-delayed #9da8a0 Delayed feed with text and last-known time.

 feed-offline #ff8982 Unavailable feed with text and last-known time if available.

 grid-line rgba(47, 191, 113, 0.12) Perspective grid floors and HUD grids behind hero objects. Decorative only, never under body text.

 frame-line rgba(201, 161, 58, 0.22) Decorative frame line in hero and 3D compositions.

 holo-edge rgba(47, 191, 113, 0.45) Border of the holo card, the one panel per view that holds the key action or checklist.

 Foundations

## Type scale
 Clash Display for headlines, General Sans for text, JetBrains Mono for figures, Instrument Serif for occasional editorial accents. System fonts provide fallback when hosted fonts are unavailable.
 hero clamp(2rem, 5vw, 3.75rem) / 1.08 · 500
 Professional trading signals, delivered live to your phone.

 hero-mobile 32px / 1.08 · 500
 hero-mobile

 section-title 30px / 1.15 · 500
 Everything lands in one Telegram feed

 section-title-mobile 26px / 1.15 · 500
 section-title-mobile

 card-title 18px / 24px · 500
 card-title

 wordmark 15px / 24px · 500
 EzyMap ALGO

 display-accent 30px / 1.15 · 400
 signals worth acting on

 lead 18px / 28px · 400
 lead

 body 16px / 1.625 · 400
 Forex, commodities and crypto analysis from a 10-year veteran trader.

 body-sm 14px / 20px · 400
 body-sm

 button-lg 15px / 20px · 600
 button-lg

 button-sm 13px / 18px · 600
 button-sm

 caption 12px / 16px · 500
 caption

 label-caps 11px / 16px · 700
 ACTIVE MEMBERS

 flag 11px / 14px · 700
 RUNNING

 eyebrow 11px / 16px · 500
 INSIDE THE DESK

 price 14px / 20px · 500
 2,395.120

 Foundations

## Spacing
 space-1 4px 
 space-1.5 6px 
 space-2 8px 
 space-2.5 10px 
 space-3 12px 
 space-4 16px 
 space-5 20px 
 space-6 24px 
 space-8 32px 
 space-12 56px 
 space-20 96px 
 control-sm 40px 
 control-md 44px 
 control-lg 48px 

 Foundations

## Radii
 radius-sm · 4px 
 radius-md · 6px 
 radius-lg · 8px 
 radius-button-lg · 10px 
 radius-xl · 16px 
 radius-2xl · 20px 
 radius-3xl · 24px 
 radius-full · 9999px 

 Foundations

## Shadows and gradients
 shadow-gold 
 shadow-green 
 shadow-elevated 
 shadow-glass 
 shadow-button-primary 
 shadow-card-hover 
 shadow-book 
 shadow-holo 

### Gradients
 gradient-hero 
 gradient-metal 
 gradient-gold 
 gradient-green 
 gradient-brand 
 gradient-hero-pill 
 gradient-holo-glow 

 Components

## Components
 All 31 components live, with controls for their props and a copy-paste install snippet each — this is the component registry. Every card links to its README in the repository.

 Components

## Motion utilities
 From assets/motion/ezymap-motion.css , ezymap-motion-3d.css , ezymap-motion-scroll.css , ezymap-motion-text.css , ezymap-motion-hero.css and ezymap-motion-product.css . See the motion playground (motion.html) for live utilities and the motion studio (studio.html) for reusable scenes.

 ![Animated EzyMap mark]
 ezm-mark-animated assets/logos/ezymap-mark-animated.svg Float + orbit comet, once per view.

 ezm-float .ezm-float Gentle 8px bob, 6s cycle.

 ezm-blink .ezm-blink Live-dot pulse for badges.

 ezm-shimmer .ezm-shimmer Sweep for skeletons and premium surfaces.

 ezm-pulse-ring .ezm-pulse-ring Expanding ring on live elements.

 XAUUSD 2,395.12 EURUSD 1.0842 BTCUSD 97,420 XAUUSD 2,395.12 EURUSD 1.0842 BTCUSD 97,420 

 ezm-marquee .ezm-marquee Seamless loop; pauses on hover.

 ezm-float-x .ezm-float-x Horizontal drift for wide stages.

 ezm-breathe .ezm-breathe Gentle scale pulse for hero objects.

 ezm-orbit .ezm-orbit Rotating wrapper; child orbits the centre.

 ezm-tilt .ezm-tilt CSS-only 3D hover tilt. Pointer-tracked version is the Tilt component.

 live signals 
 ezm-text-shimmer .ezm-text-shimmer Gradient sweep for one accent word.

 ezm-pan .ezm-pan Slow gradient drift on premium surfaces.

 HUD scan 
 ezm-scan .ezm-scan Sheen sweep for live panels.

 ![Animated orbit EzyMap mark]
 ezm-mark-animated-orbit assets/logos/ezymap-mark-animated-orbit.svg Gem floats while a gold ring rotates. New 3D variant.

 ![EzyMap hero mark]
 ezm-mark-hero assets/logos/ezymap-mark-hero.svg Full stack: float, counter-rotating rings, comet, halo pulse, sheen. v2.2.

 ![EzyMap fintech mark]
 ezm-mark-fintech assets/logos/ezymap-mark-fintech.svg Gem above a candlestick cluster with a gold trend line.

 ![EzyMap gold mark]
 ezm-mark-gold assets/logos/ezymap-mark-gold.svg All-metal gold gem for premium, one-per-view moments.

 ![EzyMap animated lockup]
 ezm-horizontal-animated assets/logos/ezymap-horizontal-animated.svg Lockup with sheen wordmark and marching gold rule.

 ![EzyMap animated app icon]
 ezm-appicon-animated assets/logos/ezymap-appicon-animated.svg Animated app-icon tile for heroes and store pages.

 ezm-kenburns .ezm-kenburns Slow zoom-pan for hero imagery.

 aurora backdrop 
 ezm-aurora .ezm-aurora Drifting green/gold glows behind hero content.

 ezm-grid-scroll .ezm-grid-scroll Scrolling perspective grid for HUD sections.

 left right 
 ezm-slide-left / right / scale-in .ezm-slide-* Entrance pair for staggered reveals.

 NEW 
 ezm-wiggle / ezm-heartbeat .ezm-wiggle Attention wiggle and live double-thump.

 NFP 210K CPI 3.1% FOMC 6d NFP 210K CPI 3.1% FOMC 6d 

 ezm-marquee-reverse .ezm-marquee-reverse Counter-scrolling strip for paired tickers.

 2,395.120 +12.35 
 ezm-caret .ezm-caret Blinking caret for live feeds and terminals.

 ezm-3d-turn .ezm-3d-turn Continuous Y-axis turn, like a gem on a stand.

 ezm-3d-wobble .ezm-3d-wobble Slow X/Y wobble with a small lift for hero objects.

 ezm-ring-3d .ezm-ring-3d Tilted orbit ring spinning around a centre object.

 front 
 back 

 ezm-flip .ezm-flip 3D card flip on hover or keyboard focus.

 hover 

 ezm-depth .ezm-depth Lifts toward the viewer on hover or focus.

 beam 

 ezm-beam .ezm-beam Rotating conic border beam.

 live 

 ezm-glow .ezm-glow Breathing green and gold glow for live surfaces.

 ezm-reveal-3d / ezm-stagger .ezm-stagger Staggered 3D entrance for lists and grids.

 PREMIUM 
 ezm-gold-flow .ezm-gold-flow Moving gold gradient for premium buttons and badges.

 ![]

 ezm-product-lift / ezm-sheen .ezm-product-lift .ezm-sheen Hover lift with underglow plus a sheen sweep for product tiles.

 LIVE 
 ezm-live-ping .ezm-live-ping.is-live Expanding ping ring for live badges. Add .is-live to run.

 ezm-dash-flow .ezm-dash-flow Marching dashes for SVG rules and route lines.

 Components

## Depth
 CSS 3D stages from ezymap-motion-3d.css , the 3D React components and the golden mascot stage ( components/mascot-stage.js ). Every animation stops under reduced motion. Print artifacts carry depth as rendered stills in the PDF deck.

 ezm-cube-3d .ezm-cube-3d > .ezm-cube-face Rotating metal/green/gold cube.

 ezm-orbit-3d .ezm-orbit-3d > .ezm-orbit-3d-marker Tilted ring of markers, set --i per marker.

 front 
 back 

 ezm-flip .ezm-flip Hover/focus flip.

 ezm-ring-3d .ezm-ring-3d Tilted orbit ring.

 The golden mascot stage (../preview-mascot.html) mounts the same mascot-stage.js module with lazy three.js, an offscreen pause and a reduced-motion pose. The brand sheet deck (../decks/brand-sheet.html) renders to PDF with 3D stills.

 Brand

## Product icons
 One app-icon tile per ready product, from assets/products/ . Every product also ships -animated , -extrude and -glass variants in SVG and 256px PNG — see the variant grid below.

### Variants

 Brand

## Logo families
 The main EzyMap mark, the Macro Fundamentals logo set, and the EzyAI files kept as reference.

 Use a dark surface for compatible logo proofs 
 White is the default canvas. Switch backgrounds to inspect white and gold variants. Select a filename to open the original artwork.

### EzyMap — main mark

### Macro Fundamentals — glyph variations

### Macro Fundamentals — logo set

#### Marks

 ![Macro Fundamentals mark, full colour]
 Mark, full colour 
 macro-mark-fullcolour.svg 

 ![Macro Fundamentals mark, gold]
 Mark, gold 
 macro-mark-gold.svg 

 ![Macro Fundamentals mark, white]
 Mark, white 
 macro-mark-white.svg 

 ![Macro Fundamentals mark, black]
 Mark, black 
 macro-mark-black.svg 

 ![Macro Fundamentals mark, green]
 Mark, green 
 macro-mark-green.svg 

#### Lockups

 ![Macro Fundamentals horizontal lockup, light background]
 Horizontal lockup, light 
 macro-lockup-horizontal-light.svg 

 ![Macro Fundamentals horizontal lockup, dark background]
 Horizontal lockup, dark 
 macro-lockup-horizontal-dark.svg 

 ![Macro Fundamentals stacked lockup]
 Stacked lockup 
 macro-lockup-stacked.svg 

#### Avatars and banner

 ![Macro Fundamentals avatar, light]
 Avatar, light 
 macro-avatar-light.svg 

 ![Macro Fundamentals avatar, black]
 Avatar, black 
 macro-avatar-black.svg 

 ![Macro Fundamentals avatar, gold]
 Avatar, gold 
 macro-avatar-gold.svg 

 ![Macro Fundamentals avatar, green]
 Avatar, green 
 macro-avatar-green.svg 

 ![Macro Fundamentals banner, 1280 by 320]
 Banner, 1280×320 
 macro-banner-1280x320.svg 

### EzyAI — reference logo variations

#### Marks

 ![EzyAI mark, full colour]
 Mark, full colour 
 mark-E-fullcolour-1024.png 

 ![EzyAI mark, gold]
 Mark, gold 
 mark-F-gold-1024.png 

 ![EzyAI mark, white]
 Mark, white 
 mark-G-white-1024.png 

 ![EzyAI mark, black]
 Mark, black 
 mark-H-black-1024.png 

#### Lockups

 ![EzyAI horizontal lockup, light background]
 Horizontal lockup, light 
 lockup-I-horizontal-light.png 

 ![EzyAI horizontal lockup, dark background]
 Horizontal lockup, dark 
 lockup-J-horizontal-dark.png 

 ![EzyAI stacked lockup]
 Stacked lockup 
 lockup-K-stacked.png 

#### Avatars and banner

 ![EzyAI avatar, green]
 Avatar, green 
 pfp-A-green-512.png 

 ![EzyAI avatar, black]
 Avatar, black 
 pfp-B-black-512.png 

 ![EzyAI avatar, wordmark]
 Avatar, wordmark 
 pfp-C-wordmark-512.png 

 ![EzyAI avatar, gold]
 Avatar, gold 
 pfp-D-gold-512.png 

 ![EzyAI Telegram banner, 1280 by 320]
 Telegram banner, 1280×320 
 banner-telegram-1280x320.png 

 Accessibility

## Built to be usable by everyone

- Reduced motion. The motion utilities provide static poses under prefers-reduced-motion: reduce — loops freeze at rest, entrances show the final frame, scroll-driven classes don't run. Try it: enable "reduce motion" in your OS accessibility settings and reload this page.

- No JavaScript. Content is never hidden without scripting. The Reveal component's hidden state only applies after mount adds html.js ; scroll-driven motion is gated behind @supports (animation-timeline) and no-preference .

- Keyboard. All interactive elements show a 2px accent focus ring offset from the background; product tiles, flip cards and depth cards are focusable and respond to :focus-visible .

- Colour. Text pairs are AA-checked per surface (see token usage notes); up/down market states always pair colour with a sign or arrow, and the only red is SignalFlag "Stopped".

- Images. ProductIcon and EzyMapLogo ship sensible default alt text; decorative marks use aria-hidden . Marquee strips pause on hover and focus.

 Live demos of every motion utility, including the reduced-motion behaviour, are on the motion playground (motion.html).

 EzyMap design system v2.7.0 · All rights reserved. Proprietary.
