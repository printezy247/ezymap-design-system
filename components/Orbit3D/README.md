# Orbit3D
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Orbit3D } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Orbit3D`.
A tilted ring of markers orbiting a centre point, like satellites around the gem.
- **Use** behind or around a hero object to say "live network, always moving". Markers are 2 to 8; three is the default and usually right.
- Decorative only: `aria-hidden`, no content, no data. Static under reduced motion.
- For a ring around a flat logo use the CSS class `.ezm-ring-3d` directly; this component carries its own markers.
**Live demo:** [docs/index.html#comp-Orbit3D](../../docs/index.html#comp-Orbit3D)
