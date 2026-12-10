# TextReveal
## Install
```tsx
import "@ezymap/design-system/components/bundle.css";
import { TextReveal } from "@ezymap/design-system/react";
```
Vanilla: load React 18 UMD, then `components/bundle.js`; use `window.EzyMap.TextReveal`.
Reveal-on-mount text in three modes.
- **words**: each word rises and fades in with a 60ms stagger. For a hero headline.
- **lines**: each newline line rises out of a mask at 90ms stagger. For large display heads where a word stagger is too busy.
- **underline**: the phrase keeps a gradient underline that draws in from the left. One accent phrase per view.
- Static and fully legible under reduced motion, and content is visible with scripting off: the stylesheet only animates, it never hides. `delay` shifts the whole sequence.
- Do not wrap paragraphs: reveals are for one or two display lines, not body copy.
**Live demo:** [docs/index.html#comp-TextReveal](../../docs/index.html#comp-TextReveal)
