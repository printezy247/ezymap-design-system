# DepthHero

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { DepthHero, Parallax3D } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.DepthHero`.

A painted depth stack: layers sit behind the hero object, each pushed further back, scaled down and faded, so the object reads as floating in space. `Parallax3D` is the pointer-tracked sibling: it writes `--px` / `--py` per layer weight.

- **Use** behind a hero object (gem, product icon, one number) where a single gradient would read flat. Layers are the consumer's; the front layer carries the object.
- **Props:** `layers` (or plain children, which become one layer), `spread` (px between layers, default 18), `tilt` (degrees, default 12). `Parallax3D` adds `depths` and `settleMs`.
- **Don't** put copy on a back layer: it is deliberately faded. One depth scene per view.
- Under `prefers-reduced-motion` layers hold their static pose; the pointer version stops tracking.

**Live demo:** [docs/index.html#comp-DepthHero](../../docs/index.html#comp-DepthHero)
