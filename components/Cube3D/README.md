# Cube3D
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Cube3D } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Cube3D`.
A rotating cube with three material facets: brushed metal front, green side, gold side.
- **Use** as a hero object or a section's one decorative 3D moment, and as the set piece for video stills where the video pack draws its own cube. Children render on the metal face: put a gem mark, a product icon or one short number there.
- Static and legible under reduced motion; `aria-hidden` by design, so never put required content inside.
- One per view. A second cube or coin in the same viewport competes with the hero.
- For the flat ring around a centre object use `Orbit3D`; for a stack of plates use `CardStack`.
**Live demo:** [docs/index.html#comp-Cube3D](../../docs/index.html#comp-Cube3D)
