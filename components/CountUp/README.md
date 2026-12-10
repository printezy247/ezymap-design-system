# CountUp
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { CountUp } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.CountUp`.
Counts from one value to another on mount with an ease-out cubic.
- **Use** on one hero figure per view: a member count, a total R, a track-record figure. Never on table cells or prices: those stay static and tabular.
- `value` (target), `from` (default 0), `decimals`, `duration` (default 900ms), `prefix`/`suffix` ("$", "R"), `group` (thousands separators).
- Reduced motion and scripting off render the final value immediately, so the number is never hidden from anyone. Set `aria-label` on the wrapper if the figure needs its unit read out.
- The figure must be real. A counting animation does not make an illustrative number honest: label samples as samples.
**Live demo:** [docs/index.html#comp-CountUp](../../docs/index.html#comp-CountUp)
