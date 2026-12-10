# Badge
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Badge } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Badge`.
Generic status pill in five tones and three fills.
- **Use** for app statuses that are not signal lifecycle or feed health: draft vs published, synced, trial, region. For signals use `SignalFlag`, for feeds `FeedStatus`, for signed changes `DeltaBadge`.
- `tone`: `success` (market-up green), `warning` (accent gold), `danger` (destructive), `neutral` (status-neutral), `info` (primary). `variant`: `soft` (tinted fill, default), `outline` (hairline), `solid` (filled, sparingly: one per view at most).
- `dot` adds a leading dot; decorative only, the label carries the meaning.
- A dirty draft is `warning` + `dot`; a saved state is `success` without a dot.
**Live demo:** [docs/index.html#comp-Badge](../../docs/index.html#comp-Badge)
