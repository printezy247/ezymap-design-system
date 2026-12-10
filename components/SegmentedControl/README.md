# SegmentedControl
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { SegmentedControl } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.SegmentedControl`.
Single-select segmented control with radiogroup semantics.
- **Use** for 2 to 5 mutually exclusive choices that are all visible at once: timeframes, side filters, theme toggles, units. For more than five or a long label list, use `Tabs` or a `select`.
- `label` names the group for screen readers ("Timeframe"); every option keeps its own text label.
- `size`: `sm` 32px for dense desk rows, `md` 38px default.
- Selected state is a filled segment with `selected-bg`; never express selection with colour alone, the filled segment is the state.
**Live demo:** [docs/index.html#comp-SegmentedControl](../../docs/index.html#comp-SegmentedControl)
