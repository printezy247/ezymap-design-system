# Glossary · EzyMap

> Plain definitions of the EzyMap design system terms: tokens, themes, bundles, motion utilities and the asset manifest.

Canonical: https://printezy247.github.io/ezymap-design-system/docs/glossary.html

![EzyMap design system] (./)
 Showcase (index.html)Desk (desk.html)Motion (motion.html)Studio (studio.html)Design kit (design-kit.html)Voice (voice.html) 

 Reference

# Glossary

 Plain definitions of the terms used across the EzyMap design system and its docs.

 EzyMap The only brand: a trading-signal product that publishes market reads to Telegram. One word, capital E and M. 
 Token A named design value (colour, spacing, radius, shadow, gradient, motion, breakpoint, type style) stored in tokens/tokens.json and generated into CSS variables, TypeScript and a Tailwind preset. 
 Theme A full set of colour values. Dark is the root default; light applies under data-theme="light" on the html element. 
 Type style A named text class in tokens.css (hero, body, caption, price…) with family, size, line height, weight and optional tracking. 
 Motion utility A ready CSS class ( ezm-float , ezm-beam , ezm-cube-3d …) that animates transform or opacity, with a prefers-reduced-motion fallback. 
 Vanilla bundle components/bundle.js , a classic script that sets window.EzyMap when window.React is present. No build step. 
 Asset manifest assets/manifest.json , the generated catalog of every logo, product icon, motion stylesheet and 3D model, queryable with node scripts/manifest.mjs . 
 Macro Bot An EzyMap product with its own glyph. Not a separate brand. 
 Golden mascot The 3D character hero ( assets/3d/mascot.glb ) used on the landing page and in the comic pipeline. 
 SignalFlag The component that shows a trade signal state (pending, running, tp, be, sl, cancelled). The only place status-stop red appears.
