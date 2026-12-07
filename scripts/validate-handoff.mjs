#!/usr/bin/env node
// Validates a handoff job JSON file against handoff/schema.json.
// Run: node scripts/validate-handoff.mjs handoff/sample-job.json
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { repoRoot, readJson, validate } from "./handoff-lib.mjs";

const file = resolve(process.argv[2] ?? "handoff/sample-job.json");
const errors = validate(JSON.parse(readFileSync(file, "utf8")), readJson("handoff/schema.json"));
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`handoff ok: ${file.replace(repoRoot + "/", "")}`);
