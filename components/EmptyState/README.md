# EmptyState
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { EmptyState, Button } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.EmptyState`.
Empty state for lists, tables and filtered views that return nothing.
- **Use** when a surface has data to show but none yet, or filters removed everything. Loading uses `Skeleton`; failure uses `ErrorState`.
- One icon (24px, optional), a one-line `title` in display face, a one-sentence `description` that says what to do next, and at most one `action`.
- Never leave a blank region: an empty table body without an `EmptyState` is a dead end. Wire `DataTable`'s `empty` prop or render one beside the list.
- Keep the sentence concrete ("Add your first alert from the Watchlist tab"), not apologetic.
**Live demo:** [docs/index.html#comp-EmptyState](../../docs/index.html#comp-EmptyState)
