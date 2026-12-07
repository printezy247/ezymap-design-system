# Parallax3D

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { Parallax3D } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Parallax3D`.

A pointer-driven depth container. It sets `--px` and `--py` (−1 to 1) on the root as the pointer moves; child elements marked `.ezm-parallax-3d__layer` with a `--depth` value move at different rates.

- **Use** to give a hero scene or product stage depth: wrap the scene, give each layer a `--depth` (0.1 for far background, 1 for the foreground object).
- **Props:** none of its own — it passes through standard div props plus `onPointerMove` / `onPointerLeave`.
- **Don't** put copy or controls on a moving layer. Depth belongs to decoration; text that shifts under the pointer is hard to track and hard to click.
- **Don't** nest two containers — the inner one overwrites the outer one's custom properties. Compose one scene per container with several layers instead.
- On pointer-leave the scene settles back to `--px: 0; --py: 0`. Under `prefers-reduced-motion` the layers hold still (`transform: none`), so the scene renders as a flat composition.

**Live demo:** [docs/index.html#comp-Parallax3D](../../docs/index.html#comp-Parallax3D)
