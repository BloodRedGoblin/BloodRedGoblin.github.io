import { EVENT_DATA } from "../data.js?v=14";
import { STAGE_CONFIG, ROLES } from "../config.js?v=14";
import { showBossInfo } from "./stages.js?v=14";
import { adjustedScore, fmtPct } from "../core/score.js?v=14";

const slots = Array(5).fill(null);
let sort = "score";
let allNext = false;
let boss = "all";
const SHORT = { "Giorno Giovanna": "Giorno", "Jotaro Kujo": "Jotaro", "Caesar Zeppeli": "Caesar", "Will. A. Zeppeli": "Zeppeli", "Bruno Bucciarati": "Bruno", "Kakyoin Noriaki": "Kakyoin", "Leona Abbachio": "Abbacchio", "Mario Zucchero": "Zucchero" };
const short = (c) => SHORT[c] || c;
let role = Object.keys(ROLES)[0];
const $ = (id) => document.getElementById(id);
const roleOf = (c) => Object.keys(ROLES).find((r) => ROLES[r].includes(c));
const icon = (r) => (r ? `<img src="assets/roles/${r.toLowerCase()}.png" alt="${r}" title="${r}">` : "");

function place(name, i = slots.indexOf(null)) {
  if (i < 0 || !roleOf(name)) return;
  const old = slots.indexOf(name);
  if (old >= 0) slots[old] = null;
  slots[i] = name;
  render();
}

function render() {
  const cfg = STAGE_CONFIG[boss];

  showBossInfo(boss);
  $("finder-bosses").innerHTML = [["all", "All bosses"], ...Object.entries(STAGE_CONFIG).map(([k, c]) => [k, c.displayName])]
    .map(([k, label]) => `<button type="button" class="finder-pick${k === boss ? " active" : ""}" data-boss="${k}">${label}</button>`).join("");
  const picked = slots.filter(Boolean);
  const teams = new Map();
  EVENT_DATA.filter((r) => (!cfg || r.b === boss) && r.r >= 10 && r.c.length === 5 && picked.every((c) => r.c.includes(c)))
    .forEach((r) => {
      const key = [...r.c].sort().join(", ");
      if (!teams.has(key)) teams.set(key, []);
      teams.get(key).push(r);
    });
  const val = (t) => (sort === "runs" ? t.runs.length : t.score?.value ?? -9);
  const rows = [...teams].map(([key, runs]) => ({ key, runs, score: adjustedScore(runs) }))
    .sort((a, b) => val(b) - val(a) || b.runs.length - a.runs.length);
  const possible = new Set(rows.flatMap((t) => t.runs[0].c));
  const hasRush = (team) => new Set(team.map(roleOf).filter(Boolean)).size >= 3;

  const all = rows.flatMap((t) => t.runs);
  const next = [...possible].filter((c) => !picked.includes(c))
    .map((c) => ({ c, s: adjustedScore(all.filter((r) => r.c.includes(c))) }))
    .filter((x) => x.s && x.s.n >= 3)
    .sort((a, b) => b.s.value - a.s.value);
  $("finder-next-wrap").hidden = !picked.length;
  $("finder-next").innerHTML = picked.length === 5 ? "Team complete." : next.slice(0, allNext ? next.length : 8).map((x) =>
    `<button type="button" draggable="true" class="finder-pick" data-char="${x.c}">${icon(roleOf(x.c))}${short(x.c)}</button>`).join("") || "Not enough data for this combination.";
  if (picked.length < 5 && next.length > 8) $("finder-next").innerHTML += `<button type="button" class="finder-pick" data-more>${allNext ? "Show less" : `Show all ${next.length}`}</button>`;
  document.querySelectorAll("#finder th[data-sort]").forEach((th) => {
    th.style.cursor = "pointer";
    th.textContent = (th.dataset.sort === "runs" ? "Runs" : "Damage ±") + (th.dataset.sort === sort ? " ↓" : " ↕");
  });

  $("finder-slots").innerHTML = slots.map((c, i) =>
    `<button type="button" class="finder-slot${c ? " filled" : ""}" data-slot="${i}">${c ? `<span class="finder-pick">${icon(roleOf(c))}${c}</span>` : `Slot ${i + 1}`}</button>`).join("");
  const n = new Set(picked.map(roleOf)).size;
  $("finder-rush").textContent = `${picked.length}/5 picked · ${n}/3 roles for Rush ${n >= 3 ? "✓" : ""}`;
  $("finder-roles").innerHTML = Object.keys(ROLES).map((r) =>
    `<button type="button" class="finder-pick${r === role ? " active" : ""}" data-role="${r}">${icon(r)}${r}</button>`).join("");
  $("finder-chars").innerHTML = ROLES[role].filter((c) => !picked.includes(c)).map((c) =>
    `<button type="button" draggable="true" class="finder-pick${possible.has(c) ? "" : " faded"}" data-char="${c}">${c}</button>`).join("");

  $("finder-count").textContent = `${rows.length} recorded R10+ teams match${rows.length > 15 ? " (top 15 shown)" : ""}.`;
  $("finder-body").innerHTML = rows.slice(0, 15).map((t) => `
    <tr><td><div class="finder-team">${[...t.runs[0].c].sort((a, b) => Object.keys(ROLES).indexOf(roleOf(a)) - Object.keys(ROLES).indexOf(roleOf(b))).map((c) => `<span class="${picked.includes(c) ? "picked" : ""}" title="${c}">${icon(roleOf(c))}${short(c)}</span>`).join("")}</div></td><td>${hasRush(t.runs[0].c) ? "✓" : "✗"}</td><td class="num">${t.score ? `<span class="${t.score.n < 3 ? "finder-thin" : ""}" title="Based on ${t.score.n} comparable run(s)">${fmtPct(t.score.value)}</span>` : "–"}</td>
    <td class="num">${t.runs.length}</td><td class="num">${t.runs.filter((r) => r.k).length}</td></tr>`).join("")
    || `<tr><td colspan="5">Nobody has played this combination yet. Remove a pick to see alternatives.</td></tr>`;
}

export function renderFinder() {
  $("finder").addEventListener("click", (e) => {
    const th = e.target.closest("th[data-sort]");
    if (th) { sort = th.dataset.sort; render(); }
  });
  $("finder").addEventListener("click", (e) => {
    if (e.target.closest("[data-more]")) { allNext = !allNext; render(); }
  });
  $("finder-clear").addEventListener("click", () => { slots.fill(null); render(); });
  $("finder").addEventListener("click", (e) => {
    const el = e.target.closest("[data-char], [data-role], [data-slot], [data-boss]");
    if (!el) return;
    if (el.dataset.char) return place(el.dataset.char);
    if (el.dataset.boss) boss = el.dataset.boss;
    else if (el.dataset.role) role = el.dataset.role;
    else slots[el.dataset.slot] = null;
    render();
  });
  $("finder").addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", e.target.dataset?.char || ""));
  $("finder-slots").addEventListener("dragover", (e) => e.preventDefault());
  $("finder-slots").addEventListener("drop", (e) => {
    e.preventDefault();
    const slot = e.target.closest("[data-slot]");
    if (slot) place(e.dataTransfer.getData("text/plain"), Number(slot.dataset.slot));
  });
  render();
}
