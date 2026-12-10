# ExtrudeText
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { ExtrudeText } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.ExtrudeText`.
Offset-copy extruded type: the display face with stacked colour shadows giving 3D depth.
- **Use** on short marks and numerals: a poster price, a hero number, a section figure. Never on running copy or body text.
- `tone`: `ink` (default), `green`, `gold`. `depth` is 1 to 7 steps; 4 is the default and 7 is the poster maximum.
- The offsets are `color-mix` of `foreground` into `background`, so the treatment survives both themes. Under forced colors the shadows vanish and the type reads flat: acceptable.
**Live demo:** [docs/index.html#comp-ExtrudeText](../../docs/index.html#comp-ExtrudeText)
