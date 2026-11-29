#!/usr/bin/env node
// Reproducible OBJ/MTL -> GLB conversion for the golden mascot hero asset.
// Source: assets/3d/ezymap-set-1-golden-mascot.{obj,mtl} (kept as canonical).
// Output: assets/3d/mascot.glb (served by the hero; ~50% smaller than OBJ).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'assets/3d/ezymap-set-1-golden-mascot.obj');
const out = join(root, 'assets/3d/mascot.glb');
if (!existsSync(src)) throw new Error(`Missing source: ${src}`);

execFileSync('npx', ['--yes', 'obj2gltf', '-i', src, '-o', out], {
  cwd: root,
  stdio: 'inherit',
});
console.log(`wrote ${out}`);
