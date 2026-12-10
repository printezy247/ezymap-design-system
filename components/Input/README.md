# Input
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Input } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Input`.
Text input with a visible label, a reserved helper line and inline validation.
- **Use** for every form field in desk and SaaS surfaces: settings, pairing codes, sizing inputs, search.
- `label` is required and always visible: placeholder-only labels are a failure. `helperText` sits under the box and reserves `min-height: 1lh`, so the line never shifts layout when an `error` replaces it.
- `error` swaps the helper text for the message, sets `aria-invalid` and links the message via `aria-describedby`. `invalid` marks the field without a message.
- `mono` sets the value in `price` style for levels and codes; `prefix`/`suffix` hold units ("$", "USD") inside the box.
- Sizes: `sm` 38px for dense desk UIs, `md` 44px default. Do not shrink below `sm`.
**Live demo:** [docs/index.html#comp-Input](../../docs/index.html#comp-Input)
