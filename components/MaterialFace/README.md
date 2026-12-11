# MaterialFace

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { MaterialFace, CornerBracket } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.MaterialFace`.

One facet of a 3D object, cut from one of the four EzyMap materials: brushed `metal`, `green`, `gold` or `quiet`. `CornerBracket` is the hairline framing corner used by HUD layouts.

- **Use** when composing your own cube, coin, card edge or podium: the component owns the surface recipe, you own the geometry and the transforms.
- **Props:** `material` (default `metal`), children render on the facet. A facet is decorative by default (`aria-hidden`); pass an `aria-label` to opt it into an accessible name.
- **Don't** put load-bearing copy on a facet: a facet is a surface, not a message.
- Materials read from tokens (`--gradient-metal`, `--gradient-green`, `--gradient-gold`), so both themes stay correct.

**Live demo:** [docs/index.html#comp-MaterialFace](../../docs/index.html#comp-MaterialFace)
