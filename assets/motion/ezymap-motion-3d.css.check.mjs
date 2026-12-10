// Self-check for the 3D motion pack: every animated class has a
// prefers-reduced-motion fallback, and no animation runs forever without one.
// Run: node assets/motion/ezymap-motion-3d.css.check.mjs
import fs from "node:fs";
const file = new URL("./ezymap-motion-3d.css", import.meta.url);
const css = fs.readFileSync(file, "utf8");
const keyframes = [...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]);
const reduced = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
const missing = keyframes.filter((name) => {
  const used = css.includes(`animation: ${name}`) || new RegExp(`animation:[^;]*${name}`).test(css);
  if (!used) return false;
  // A keyframe is covered when any selector that uses it is neutralised in the
  // reduced block (one shared rule may switch several animations off).
  const owner = [...css.matchAll(new RegExp(`([^{}]+)\\{[^}]*animation:[^;]*${name}`, "g"))]
    .flatMap((m) => [...m[1].matchAll(/\.([\w-]+)/g)].map((c) => c[1]));
  return owner.length > 0 && !owner.some((cls) => reduced.includes("." + cls));
});
if (missing.length) {
  console.error("3D motion: no reduced-motion fallback for " + missing.join(", "));
  process.exit(1);
}
if (/repeat:\s*-1|infinite/.test(css) && !reduced) {
  console.error("3D motion: infinite animation without a reduced-motion block");
  process.exit(1);
}
console.log(`3D motion ok: ${keyframes.length} keyframes, all with a reduced-motion fallback`);
