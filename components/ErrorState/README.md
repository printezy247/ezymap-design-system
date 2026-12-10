# ErrorState
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { ErrorState } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.ErrorState`.
Error state with an optional retry action.
- **Use** when a request or a feed fails and the surface cannot render its content. Loading uses `Skeleton`; an empty result uses `EmptyState`.
- Renders `role="alert"` so screen readers announce it. `title` names the failure plainly ("Price unavailable"), `description` says what the user can do about it. Never show a raw stack trace or a status code alone.
- `onRetry` renders the retry button; `retrying` disables it and swaps the label to "Retrying" while the request is in flight.
- If the failure is recoverable by the user changing something (filters, connection), say that in the description instead of offering a retry that will fail the same way.
**Live demo:** [docs/index.html#comp-ErrorState](../../docs/index.html#comp-ErrorState)
