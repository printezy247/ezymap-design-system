# GlowCard

The premium surface: the brushed-metal card with an animated edge — a breathing green/gold glow (`ezm-glow`) for live or key content, or the rotating conic border beam (`ezm-beam`) for the one hero panel per view.

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { GlowCard } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.GlowCard`.

## Use

- **Props:** `variant` (`"glow"` default, `"beam"`), `eyebrow`, `title`, children — same slots as `Card`.
- One animated-edge card per view. More than that and the effect stops reading as premium and starts reading as noise.
- **Don't** put a `beam` card inside a list or a repeated grid item — the rotating border is reserved for the one panel per view that holds the key action or checklist.
- Both animations stop under `prefers-reduced-motion`, leaving a normal card.

**Live demo:** [docs/index.html#comp-GlowCard](../../docs/index.html#comp-GlowCard)
