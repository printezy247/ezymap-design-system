# VideoStage

## Install

```tsx
import "@ezymap/design-system/components/bundle.css";
import { VideoStage } from "@ezymap/design-system/react";
```

Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.VideoStage`.

The composition-safe shell for a video frame or a still exported from one. It reserves the platform safe areas as padding, so nothing inside a 9:16 stage can be clipped by a TikTok or Reels caption bar: top 168px, bottom 590px and 64px sides stay clear. 16:9 keeps a 96px margin, 1:1 and 4:5 keep 96px.

- **Use** as the outer box of any video layout, then compose inside it: a canvas, a `<video>`, a chart panel or a still image.
- **Props:** `format` (`16:9` default, `9:16`, `1:1`, `4:5`), `caption` (one closing line), `overline`, `runningTitle`.
- **Don't** expect it to play, record or draw: it renders no media and no overlays. Pair it with a player.
- The ground is the brand's light surface; sizes scale with the frame, so test at 1080 wide before exporting.

**Live demo:** [docs/index.html#comp-VideoStage](../../docs/index.html#comp-VideoStage)
