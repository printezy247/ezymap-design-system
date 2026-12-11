# TwinFaceStack

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { TwinFaceStack } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.TwinFaceStack`.

Two cards set face to face with a gold seam between them: the comparison shape for before / after, rule / counter-example, entry / exit. Each face is a real card with its own border, so nothing is wrapped in a shared container.

- **Use** when a difference is the point and an arrow would overclaim a cause. Label each face in mono so the reader knows which side is which.
- **Props:** `cards` (two entries; the first face leads), `gap` (px, default 18).
- **Don't** use it for a list of three or more: that is a normal grid, and the seam stops meaning anything.
- Under reduced motion nothing moves: the seam is decoration, not an animation.

**Live demo:** [docs/index.html#comp-TwinFaceStack](../../docs/index.html#comp-TwinFaceStack)
