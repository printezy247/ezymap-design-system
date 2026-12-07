# Carousel3D

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { Carousel3D } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Carousel3D`.

A slowly rotating 3D ring of glass cards. The ring radius adapts to the item count and the rotation pauses on hover and focus.

- **Use** as a decorative showcase — products, plans, or team cards — where the reader should glance, not read every card.
- **Props:** `items` (`{ title, subtitle }[]`), `itemWidth` (default 160), `itemHeight` (default 200).
- **Don't** put critical content or form controls on the ring: cards on the far side are back-facing and hard to reach. Anything essential goes in a normal grid next to it.
- Keep the count modest (4–8). Each card is a 3D-transformed layer, and past ~10 the ring gets crowded and slow.
- Under `prefers-reduced-motion` the ring stops rotating and holds its static pose.

**Live demo:** [docs/index.html#comp-Carousel3D](../../docs/index.html#comp-Carousel3D)
