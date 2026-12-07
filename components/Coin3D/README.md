# Coin3D

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { Coin3D } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Coin3D`.

A gold coin that spins on its vertical axis; children render on the coin face.

- **Use** for reward and premium moments — a streak count, a plan badge, a "credits" chip — where a small looping flourish earns its place.
- **Props:** `size` (diameter in px, default 72). Children become the face content.
- **Don't** use it as a product or brand mark: product glyphs are `ProductIcon`, the brand mark is `EzyMapLogo`. The coin is decoration, not identity.
- **Don't** put interactive elements or text that must be read on a spinning face — it is unreadable mid-rotation. Keep the face to a number or short glyph.
- Under `prefers-reduced-motion` the spin stops, leaving a static coin.

**Live demo:** [docs/index.html#comp-Coin3D](../../docs/index.html#comp-Coin3D)
