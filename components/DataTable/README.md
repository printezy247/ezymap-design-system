# DataTable
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { DataTable } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.DataTable`.
Data table with hairline rows, tabular numerals and built-in loading and empty states.
- **Use** for rows of structured records: signals, watchlist entries, purchases, ad clicks. For card grids, use `Card`; for one record, use `TradeCard` or `StatTile`.
- `columns` carry `key`, `header`, `numeric` (right-aligns and sets tabular figures) and an optional `render`. `label` names the table for screen readers; a visible heading above the table is better.
- `loading` swaps the body for four skeleton rows; `empty` renders an `EmptyState` when `rows` is empty. Do not render your own skeleton rows around a `DataTable`.
- `stickyHeader` pins the header row for long tables inside a scroll container. `width` on a column fixes its share (e.g. `"120px"`, `"1.4fr"`).
**Live demo:** [docs/index.html#comp-DataTable](../../docs/index.html#comp-DataTable)
