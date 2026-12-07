// Agent handoff dashboard, v1: client-side job store (localStorage) that speaks
// the background-job shape (job id, status, append-only event log) so a server
// can replace the store later without changing this UI contract.
const $ = (id) => document.getElementById(id);
const STORE = "ezymap-handoff-jobs-v1";
const state = load();
let selected = state.jobs[0]?.id ?? null;
let tokenVersion = null;
const versionReady = fetch("../tokens/tokens.json")
  .then((r) => r.json())
  .then((t) => (tokenVersion = t.version))
  .catch(() => {});

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) ?? { jobs: [] };
  } catch {
    return { jobs: [] };
  }
}
function save() {
  localStorage.setItem(STORE, JSON.stringify(state));
}
const iso = () => new Date().toISOString().replace(/\.\d+Z$/, "Z");
const job = () => state.jobs.find((j) => j.id === selected);
const status = (text) => ($("form-status").textContent = text);

// Append-only transition log; the job status is always the last event's target.
function record(j, action, to, note, by = "human") {
  j.events.push({ seq: j.events.length + 1, at: iso(), by, action, from: j.status, to, note });
  j.status = to;
  save();
  render();
}

function newJob({ request, kind, ratio, colours, drafts }) {
  const id = "job-" + Math.random().toString(36).slice(2, 8);
  return {
    id,
    request,
    kind,
    brand: { tokenVersion, theme: "light" },
    assets: [],
    constraints: { ratio, colours },
    approval: { tokenEdits: "human-only", publish: "human-only", drafts },
    meta: { requester: "Jack", createdAt: iso() },
    status: "queued",
    retries: 0,
    events: [{ seq: 1, at: iso(), by: "human", action: "queue", from: null, to: "queued", note: "Job created from the dashboard." }],
    provenance: null,
  };
}

$("job-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await versionReady;
  const request = $("request").value.trim();
  if (request.length < 10) return status("Write at least 10 characters.");
  if (!tokenVersion) return status("Token version unavailable: open this page from the site root so ../tokens/tokens.json loads.");
  const colours = [...document.querySelectorAll('input[name="colour"]:checked')].map((c) => c.value);
  const j = newJob({ request, kind: $("kind").value, ratio: $("ratio").value, colours, drafts: $("drafts").value });
  state.jobs.unshift(j);
  selected = j.id;
  save();
  render();
  $("request").value = "";
  status(`Queued ${j.id}.`);
});

$("run").onclick = () => {
  const j = job();
  if (!j) return;
  if (j.status === "failed" || j.status === "needs_human") {
    if (j.retries >= 3) return record(j, "retry-blocked", "needs_human", "Retry limit reached; needs a human.");
    j.retries += 1;
  }
  record(j, "run", "running", "Draft generation started.");
  setTimeout(() => {
    const current = state.jobs.find((x) => x.id === j.id);
    if (current && current.status === "running") {
      record(current, "draft-ready", "awaiting_approval", "Draft ready. Approve or reject before it is published.", "agent");
    }
  }, 700);
};
$("approve").onclick = () => {
  const j = job();
  if (j?.status === "awaiting_approval") record(j, "approve", "done", "Approved by human. Safe to publish.");
};
$("reject").onclick = () => {
  const j = job();
  if (j?.status === "awaiting_approval") record(j, "reject", "failed", "Rejected by human.");
};
$("edit").onclick = () => {
  const j = job();
  if (!j || j.status === "done") return;
  const next = prompt("Edit the request", j.request);
  if (next && next.trim().length >= 10) {
    j.request = next.trim();
    record(j, "edit", j.status, "Request edited in place.");
  }
};

$("export-job").onclick = () => {
  const j = job();
  if (!j) return;
  const contract = { id: j.id, request: j.request, kind: j.kind, brand: j.brand, assets: j.assets, constraints: j.constraints, approval: j.approval, meta: j.meta };
  download(`${j.id}.json`, JSON.stringify(contract, null, 2));
};

$("import").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const prov = JSON.parse(await file.text());
    const j = state.jobs.find((x) => x.id === prov.jobId);
    if (!j) throw new Error(`No job ${prov.jobId} in this browser`);
    j.provenance = prov;
    record(j, "provenance-import", prov.status === "done" ? "done" : "needs_human", `CLI run imported: ${prov.outputs.join(", ") || "no outputs"}.`);
  } catch (err) {
    status(String(err.message ?? err));
  }
  e.target.value = "";
};

function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function render() {
  $("job-list").replaceChildren(
    ...state.jobs.map((j) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "job-row" + (j.id === selected ? " is-selected" : "");
      const idSpan = document.createElement("span");
      idSpan.className = "mono";
      idSpan.textContent = j.id;
      const kindSpan = document.createElement("span");
      kindSpan.textContent = j.kind;
      const statusSpan = document.createElement("span");
      statusSpan.className = "status";
      statusSpan.dataset.status = j.status;
      statusSpan.textContent = j.status.replaceAll("_", " ");
      b.append(idSpan, kindSpan, statusSpan);
      b.onclick = () => {
        selected = j.id;
        render();
      };
      li.append(b);
      return li;
    })
  );
  const j = job();
  $("detail").hidden = !j;
  $("detail-empty").hidden = Boolean(j);
  if (!j) return;
  $("detail-id").textContent = j.id;
  $("detail-request").textContent = j.request;
  const s = $("detail-status");
  s.textContent = j.status.replaceAll("_", " ");
  s.dataset.status = j.status;
  $("run").disabled = !["queued", "failed", "needs_human"].includes(j.status);
  $("approve").disabled = j.status !== "awaiting_approval";
  $("reject").disabled = j.status !== "awaiting_approval";
  $("edit").disabled = j.status === "done";
  $("events").replaceChildren(
    ...j.events
      .slice()
      .reverse()
      .map((e) => {
        const li = document.createElement("li");
        const action = document.createElement("b");
        action.textContent = e.action;
        const at = document.createElement("span");
        at.className = "mono";
        at.textContent = e.at;
        const note = document.createElement("p");
        note.textContent = e.note;
        li.append(action, ` ${e.from ? `${e.from} → ${e.to}` : e.to} `, at, note);
        return li;
      })
  );
  $("artifacts").replaceChildren(
    ...(j.provenance?.outputs ?? []).map((o) => {
      const li = document.createElement("li");
      li.className = "mono";
      li.textContent = o;
      return li;
    })
  );
}
render();
