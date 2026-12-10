# Callout
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Callout } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Callout`.
Callout panel with a left rule: a rule, definition or caution that must not be missed.
- **Use** in lessons, runbooks and worksheets for the one thing the reader must take away. On screen it prints as a tinted panel; in print the same markup maps to the `.panel` pattern (`border-inline-start` rule, tinted fill).
- `tone`: `primary` (green rule, default), `warning` (gold, for caution), `danger` (red, for hard rules and stops), `neutral` (quiet, for definitions). Gold is the caution colour; never red unless the rule is about stopping.
- `title` is one short line; the body is plain copy. A callout is not a `Card`: one containment layer, no nested panels, no icon row.
- Keep one callout per section. A page of callouts is a page of shouting.
**Live demo:** [docs/index.html#comp-Callout](../../docs/index.html#comp-Callout)
