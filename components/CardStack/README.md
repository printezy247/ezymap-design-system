# CardStack

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { CardStack } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.CardStack`.

An Apple-style 3D deck of glass cards: cards sit front to back, and the front one springs up and rotates toward the viewer on hover, revealing the deck behind it.

- **Use** for a short list of related highlights — plans, steps, feature cards — where depth beats a flat grid.
- **Props:** `items` (`{ title, subtitle }[]`), `max` (cards shown from the front, default 3), `gap` (vertical step in px, default 10).
- **Don't** stack more than about five items — past that the deck reads as a clipped list, not a stack. `max` slices the array, so pass the order you want shown.
- Only the front card is interactive; put links and buttons there, never on the cards behind it.
- The pop and lift are pointer-driven transforms, so they stay under `prefers-reduced-motion` — nothing autoplays.

**Live demo:** [docs/index.html#comp-CardStack](../../docs/index.html#comp-CardStack)
