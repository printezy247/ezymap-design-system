# Book3D
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { Book3D } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.Book3D`.
A standing book in 3D: a cover plate over a back plate, tilting open on hover.
- **Use** for ebook previews and deck covers, where the store page shows a physical object. `cover` holds the cover art (an `<img>` or a composed cover); `title` prints under it in mono.
- The cover tilts from -18 to -26 degrees on hover and focus. `openOnHover` off makes it a still for grids and print.
- Do not put text on the back plate; it is a shadow surface. The cover content is the consumer's, supplied as an image or composed markup.
**Live demo:** [docs/index.html#comp-Book3D](../../docs/index.html#comp-Book3D)
