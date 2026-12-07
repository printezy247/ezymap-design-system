# CursorSpotlight

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { CursorSpotlight } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.CursorSpotlight`.

A page-level pointer spotlight: a soft green glow tracks the cursor across the container. The component is an empty positioned div — the glow is its `::before`, driven by `--mx` / `--my`.

- **Use** as an atmosphere layer behind a hero or a dark stage: render it as the first child of the section, absolutely positioned to fill it, and keep the content above it.
- **Don't** mount more than one per view — two spotlights fight over the same cursor and read as flicker. For a tighter bubble, set a smaller `border-radius` or size on the element instead of adding a second one.
- **Don't** put text inside it; it renders no content. It is purely decorative, so it needs no accessible label and changes nothing for screen readers.
- The glow only moves while the pointer moves (no autoplay), and with scripting off it simply rests at its default centre position — the section still looks intentional.

**Live demo:** [docs/index.html#comp-CursorSpotlight](../../docs/index.html#comp-CursorSpotlight)
