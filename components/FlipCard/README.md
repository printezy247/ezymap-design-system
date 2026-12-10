# FlipCard
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { FlipCard } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.FlipCard`.
A card that flips 180 degrees on its Y axis: front to back.
- **Use** for answer reveals in lessons and for a compact before/after pair. One flip per view; a grid of flipping cards is a toy.
- Leave `flipped` unset to flip on hover and keyboard focus (the card takes focus). Set it to drive the state yourself, e.g. from a "Reveal answer" button.
- Front and back are plain content: brand them with `surface` and `accent` respectively, never red. Keep each face to a title and one line.
- Not for navigation, and never for content that must be readable while flipped.
**Live demo:** [docs/index.html#comp-FlipCard](../../docs/index.html#comp-FlipCard)
