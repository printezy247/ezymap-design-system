# Agent handoff

A handoff job is the contract between a human request and an agent pipeline that
generates brand assets from the design system.

## Files

| File | What it is |
|---|---|
| `schema.json` | The job contract. Validated at the boundary; reject, never repair silently. |
| `sample-job.json` | A valid example, also used by the generator self-check. |
| `../docs/handoff.html` | Dashboard: compose, track, approve/edit/reject, audit trail. |
| `../scripts/handoff-run.mjs` | Runs one job: generate, gate, write provenance. |
| `../scripts/handoff-lib.mjs` | Shared validation, plan and prompt helpers (also used by the MCP server). |

## Job lifecycle

```
queued -> running -> awaiting_approval -> done
                  \-> failed -> needs_human
```

- The approval history is append-only; every transition keeps who, when and why.
- Retries apply only to flaky render steps (image, PDF, office), max 3, then `needs_human`.
- `done` requires every quality gate to pass: palette gate, layout gate, brand validator.
- Approval floors: token-schema edits and publishing are always human-only; drafts may auto-run
  (`approval.drafts`).

## Provenance

Every generated artifact lands in `assets/generated/<job-id>/` with a `provenance.json`
recording the generator, token version, design system version, resolved assets, gate
results and output files. An artifact without provenance is not shippable.

## Running a job

```bash
node scripts/validate-handoff.mjs handoff/sample-job.json
node scripts/handoff-run.mjs handoff/sample-job.json
```

PDF and office output need Chrome and the office venv respectively:

```bash
python3 -m venv .venvs/ezymap-office && .venvs/ezymap-office/bin/pip install python-pptx reportlab
```

## Dashboard (v1)

The dashboard is client-side: jobs live in `localStorage`, export/import through JSON.
Download a job, run it with the CLI, then import its `provenance.json` to close the loop.
The event shape matches the background-job pattern (job id, status, event log), so a
server can replace the store later without changing the UI contract.
