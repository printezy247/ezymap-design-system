# Dialog
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Dialog, Button } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Dialog`.
Modal dialog on the native `<dialog>` element: focus trap, Escape and backdrop dismissal come from the platform.
- **Use** for confirmations, inspectors and short forms that need the user's full attention. For a status note that does not block, use a `Card` inline instead.
- Controlled by `open` / `onClose`. `onClose` fires on Escape, backdrop click and the corner close button; the footer usually carries the explicit Cancel/Confirm pair (one `Button` primary per view).
- `title` is wired to `aria-labelledby`; keep it under one line. `description` carries the supporting sentence. `size`: `sm` (420px, confirmations), `md` (520px, default), `lg` (680px, inspectors).
- Do not stack dialogs, do not put a second dialog behind the first, and never trap focus with JavaScript when the native element already does it.
**Live demo:** [docs/index.html#comp-Dialog](../../docs/index.html#comp-Dialog)
