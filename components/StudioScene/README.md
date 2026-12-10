# StudioScene
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { StudioScene } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.StudioScene`.
The three decorative market scenes from the motion studio, as a component.
- `stack`: three plates fan out in depth to reveal market bars. `range`: a scan line crosses a bounded band. `relay`: a pulse passes along three nodes.
- **Use** as a section's visual where a chart would lie (the scenes carry no data) or as the stage dressing for a video still. The caller adds the visible title and narration; the scene is `aria-hidden` by design.
- `format`: `landscape` (16:9 default) or `portrait` (9:16, video). `playing` off renders the static final pose for stills and reduced motion.
- The editable OBJ/MTL pairs of the stack and range gate live in `assets/3d/` for Blender edits.
**Live demo:** [docs/index.html#comp-StudioScene](../../docs/index.html#comp-StudioScene)
