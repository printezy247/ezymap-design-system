# Motion playground

> Every EzyMap motion utility, live. Copy the class, paste the CSS.

Canonical: https://printezy247.github.io/ezymap-design-system/docs/motion.html

![EzyMap] (index.html)

 Showcase (index.html)Core (#core)3D (#3d)Scroll (#scroll)Text (#text)Hero (#hero)Product (#product)

 Motion · v2.7.0

# Motion playground

 Open the motion studio for scenes, video frames and 3D downloads (studio.html)

 Every EzyMap motion utility, live. Each class is plain CSS — copy the class name, the stylesheet already ships in bundle.css . Everything stops under prefers-reduced-motion .

 ezymap-motion.css

## Core motion

 Ambient loops, hovers and entrances. --marquee-duration customises loop speed; stagger children with --i .

 ezm-float .ezm-float Gentle 8px bob.

 ezm-float-slow .ezm-float-slow Slower, wider bob.

 ezm-breathe .ezm-breathe Scale pulse for hero objects.

 ezm-blink .ezm-blink Live-dot pulse.

 ezm-pulse-ring .ezm-pulse-ring Expanding ring.

 ezm-shimmer .ezm-shimmer Sweep for skeletons.

 XAUUSD EURUSD BTCUSD GBPUSD XAUUSD EURUSD BTCUSD GBPUSD 

 ezm-marquee .ezm-marquee Loop; pauses on hover.

 ezm-orbit .ezm-orbit Rotating wrapper.

 ezm-tilt .ezm-tilt CSS hover tilt.

 live signals 
 ezm-text-shimmer .ezm-text-shimmer Gradient sweep.

 2,395.120 
 ezm-caret .ezm-caret Live-feed caret.

 NEW 
 ezm-wiggle .ezm-wiggle Attention wiggle.

 ezm-heartbeat .ezm-heartbeat Double-thump live dot.

 ezm-kenburns .ezm-kenburns Slow zoom-pan.

 aurora 
 ezm-aurora .ezm-aurora Drifting glows.

 ezm-grid-scroll .ezm-grid-scroll Scrolling grid.

 ezm-rise .ezm-rise One-shot rise on load.

 ezm-scale-in .ezm-scale-in Scale entrance.

 ezm-spring-pop .ezm-spring-pop Spring entrance, ease-spring-gentle.

 ezm-blur-in .ezm-blur-in Blur crossfade entrance.

 ezm-hover-glow .ezm-hover-glow Glow halo on hover/focus.

 ezm-particle-burst .ezm-particle-burst > .ezm-particle Upward sparkles, one per --i child.

 ezm-orbit-dots .ezm-orbit-dots Six dots orbit a centre.

 ezm-dematerialize .ezm-dematerialize Starts collapsed, opens on load.

 ezm-demat-open .ezm-demat-open Adds to open the group.

 ezymap-motion-3d.css

## 3D and premium

 Depth, beams and glows. Wrap demos in .ezm-stage for the perspective context.

 ezm-3d-turn .ezm-3d-turn Y-axis turn.

 ezm-3d-wobble .ezm-3d-wobble X/Y wobble + lift.

 ezm-ring-3d .ezm-ring-3d Tilted orbit ring.

 front 
 back 

 ezm-flip .ezm-flip Hover/focus flip.

 hover 

 ezm-depth .ezm-depth Lifts toward viewer.

 beam 

 ezm-beam .ezm-beam Rotating border beam.

 live 

 ezm-glow .ezm-glow Breathing glow.

 ezm-reveal-3d / ezm-stagger .ezm-stagger Staggered entrance.

 PREMIUM 
 ezm-gold-flow .ezm-gold-flow Moving gold gradient.

 ezm-cube-3d .ezm-cube-3d > .ezm-cube-face Rotating metal/green/gold cube.

 ezm-spring-in .ezm-spring-in Spring entrance pop.

 ezm-orbit-3d .ezm-orbit-3d > .ezm-orbit-3d-marker Tilted ring of markers, set --i per marker.

 ezymap-motion-scroll.css

## Scroll-driven

 Gated behind @supports (animation-timeline) and no-preference — unsupported browsers get the final state. Scroll down: the cards reveal, zoom and stagger. Set --i on stagger children, --ezm-parallax for drift distance.

 ezm-scroll-reveal .ezm-scroll-reveal Fade + rise on entry.

 ezm-scroll-zoom .ezm-scroll-zoom Scale-up reveal.

 ezm-scroll-parallax .ezm-scroll-parallax Wrap the stage for drift.

 ezm-scroll-blur .ezm-scroll-blur Fade-through blur on entry.

 ezymap-motion-text.css

## Text motion

 Headline entrances. Set --i on word/line children for stagger.

### Trade the desk, not the noise. 

 Masked line rise 
 for big headlines 

 Signals with full transparency posted live.

 Markets: Gold Forex Crypto Gold 

 ezm-words · ezm-line · ezm-underline · ezm-rotator .ezm-* All four text utilities on one stage.

 ezymap-motion-hero.css

## Hero motion

 Pointer-reactive layers pair with ezm-hero-pointer.js ( bindHeroPointer , flashTick ). Chart draws need pathLength="1" .

 ezm-spotlight .ezm-spotlight Pointer spotlight (needs JS vars).

 ezm-candle-rise .ezm-candle-rise Candles grow on load.

 2,395.120 
 ezm-tick-up / ezm-tick-down .ezm-tick-* Price flash on change.

 ezm-draw .ezm-draw SVG line draws on.

 ezm-sparkle .ezm-sparkle Twinkle for gold accents.

 ezm-auto-glow .ezm-auto-glow Pulsing brand glow on featured panels.

 ezymap-motion-product.css

## Product motion

 Tile hovers, sheen, live pings, dash flow and the Reveal component's styles.

 ![]

 ezm-product-lift + ezm-sheen .ezm-product-lift .ezm-sheen Hover lift + sheen sweep.

 LIVE 
 ezm-live-ping .ezm-live-ping.is-live Expanding ping ring.

 ezm-dash-flow .ezm-dash-flow Marching SVG dashes.

 Accessibility

## Reduced motion

 Every utility above stops animating under prefers-reduced-motion: reduce — loops freeze at their rest state, entrances show the final frame, and scroll-driven classes simply don't run. The Reveal component's hidden state only applies after JavaScript adds html.js , so content is never invisible with scripting off.

 EzyMap design system v2.7.0 · Showcase (index.html) · llms.txt (llms.txt)
