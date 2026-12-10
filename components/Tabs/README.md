# Tabs
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Tabs } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Tabs`.
Tab strip with roving tabindex and arrow-key navigation.
- **Use** for switching views inside one surface: board/history/about on a signal page, desk filter groups, inspector panes. For a single choice that never needs a panel, use `SegmentedControl` instead.
- `items` carry `value`, `label` and optional `content`; panels render under the strip with proper `role="tabpanel"` wiring. `label` names the whole tab list for screen readers ("Signal board views").
- Arrow keys move between tabs, Home and End jump; the selected tab is the only one in the tab order.
- `variant`: `underline` (default, page-level), `enclosed` (boxed, dense desk UIs).
**Live demo:** [docs/index.html#comp-Tabs](../../docs/index.html#comp-Tabs)
