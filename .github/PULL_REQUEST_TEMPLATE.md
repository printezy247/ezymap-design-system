## Summary

<!-- What this PR does, in one or two sentences. Name the phase if it continues a multi-phase task. -->

## Phase

- [ ] Fixes (copy, correctness, metadata)
- [ ] Tokens / design contract
- [ ] Components
- [ ] Docs pages / design kit
- [ ] Tooling / validators

## Checklist

- [ ] `npm run verify` ends with `verify ok` (run it locally — do not wait on CI)
- [ ] No hand-edits to generated files (`tokens.css/.ts`, `tailwind-preset.js`, `tokens.studio.json`, `manifest.json`, `llms*.txt`, `docs/md/*`, `sitemap.xml`, `robots.txt`, generated SVG/PNG, token tables in `docs/index.html`)
- [ ] Token changes are only in `tokens/tokens.json`, with a `usage` note
- [ ] New/changed component: README with **Do/Don't**, `index.ts` export, `index.d.ts`, `bundle.js`, `meta.components`, live demo
- [ ] New docs page: registered in `docs/meta.json` and linked from the navs
- [ ] Every animation has a `prefers-reduced-motion` fallback; hidden states gated on `html.js`
- [ ] Copy follows `docs/voice.md`; illustrative data is labelled; no return promises
- [ ] EzyMap is the only brand

## Verify output

```
<!-- paste the last lines of npm run verify (verify ok) -->
```
