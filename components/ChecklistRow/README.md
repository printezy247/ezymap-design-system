# ChecklistRow
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { ChecklistRow } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.ChecklistRow`.
Checklist row with a checkbox or a write-in rule.
- **Use** for checklists the user ticks on screen (`Checkbox` variant) or prints and fills by hand (`writeIn` variant: a ruled line instead of a box). The money-management and replay checklists are the reference use.
- `label` is the item; `hint` is the optional secondary line under it. The checkbox is a real `<input>` with `accent-color: var(--primary)`: it works without JavaScript.
- `writeIn` renders no input: the row is a label with a ruled line for a pen. Use it in print-only worksheets where a dead checkbox would be a lie.
- One item per row, phrased as a checkable statement ("Risk per trade is 1% or less"), never a topic ("Risk").
**Live demo:** [docs/index.html#comp-ChecklistRow](../../docs/index.html#comp-ChecklistRow)
