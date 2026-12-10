# NumberedSteps
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { NumberedSteps } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.NumberedSteps`.
Numbered lesson steps with CSS counters, so printing keeps the numbers.
- **Use** for procedures the reader executes in order: a routine, a setup sequence, an execution checklist's lead-in. For a list without order semantics, use a plain list; for a checklist with checkboxes, use `ChecklistRow`.
- `items` carry a one-line `title` and an optional `body`. `start` continues numbering across a page break.
- Numbers render in `decimal-leading-zero` mono (`01`, `02`) in primary green; the rows sit on hairlines. Never replace the counters with emoji or hand-typed numbers.
- Three to seven steps per panel. A longer procedure belongs in sections.
**Live demo:** [docs/index.html#comp-NumberedSteps](../../docs/index.html#comp-NumberedSteps)
