# Rotator
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Rotator } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Rotator`.
A rotating keyword: one word at a time, pure CSS steps track, seamless loop.
- **Use** for one keyword slot in a headline where the sentence stays the same: "Gold, Forex, Crypto, delivered live to your phone."
- `words` holds 2 to 4 short words. `secondsPerWord` sets the hold time (default 2.2s).
- Static under reduced motion and with scripting off: the first word shows. The track only moves the list, it never hides anything.
- Not for lists of features, prices or anything the reader must compare: if the words carry information, set them in place.
**Live demo:** [docs/index.html#comp-Rotator](../../docs/index.html#comp-Rotator)
