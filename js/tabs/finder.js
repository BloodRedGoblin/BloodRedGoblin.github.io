import { provide, usedIn, state, refresh } from "../core/team.js?v=50";
import { EVENT_DATA } from "../data.js?v=50";
import { STAGE_CONFIG, ROLES, TEAMS } from "../config.js?v=50";
import { showBossInfo } from "./stages.js?v=50";
import { showCharacter } from "./characters.js?v=50";
import { CHARACTERS } from "../characters.js?v=50";
import { adjustedScore, fmtPct } from "../core/score.js?v=50";

const slots = Array(5).fill(null);
let sort = "score";
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]/g, "");
const face = (c) => `<img class="face" src="assets/faces/${slug(c)}.jpg" alt="" loading="lazy">`;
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

  $("finder-slots").innerHTML = slots.map((c, i) => c
    ? `<div class="finder-slot filled" data-slot="${i}" title="Click to remove">${face(c)}<b>${short(c)}</b><span>${icon(roleOf(c))}${roleOf(c)}</span><button type="button" class="finder-info" data-info="${c}" title="Open character sheet">i</button></div>`
    : `<div class="finder-slot" data-slot="${i}">Slot ${i + 1}</div>`).join("");
  $("finder-bonus").innerHTML = TEAMS.map((t) => ({ ...t, have: picked.filter((c) => t.members.includes(c)).length }))
    .filter((t) => t.have)
    .sort((a, b) => (b.have >= b.min) - (a.have >= a.min))
    .map((t) => `<div class="bonus${t.have >= t.min ? " on" : ""}" title="${t.members.join(", ")}"><img src="assets/groups/${t.id}.png" alt=""><span><b>${t.name}</b> ${t.have}/${t.min}<br>${t.effect}</span></div>`).join("");
  const traits = {};
  picked.flatMap((c) => CHARACTERS[c]?.keywords || []).forEach((t) => (traits[t] = (traits[t] || 0) + 1));
  $("finder-traits").innerHTML = Object.entries(traits).sort((a, b) => b[1] - a[1])
    .map(([t, x]) => `<span class="pill">${t}${x > 1 ? ` ×${x}` : ""}</span>`).join("");
  const n = new Set(picked.map(roleOf)).size;
  $("finder-rush").textContent = `${picked.length}/5 picked · ${n}/3 roles for Rush ${n >= 3 ? "✓" : ""}`;
  $("finder-roles").innerHTML = Object.keys(ROLES).map((r) =>
    `<button type="button" class="finder-pick${r === role ? " active" : ""}" data-role="${r}">${icon(r)}${r}</button>`).join("");
  $("finder-chars").innerHTML = ROLES[role].map((c) =>
    `<button type="button" draggable="true" class="finder-tile${possible.has(c) ? "" : " faded"}${picked.includes(c) ? " picked" : ""}${usedIn(c) ? " taken" : ""}" data-toggle="${c}" title="${usedIn(c) ? `Already in Team ${usedIn(c)}` : c}">${face(c)}<span>${short(c)}</span></button>`).join("");

  $("finder-count").textContent = `${rows.length} recorded R10+ teams match${rows.length > 15 ? " (top 15 shown)" : ""}.`;
  $("finder-body").innerHTML = rows.slice(0, 15).map((t) => `
    <tr class="${t.runs[0].c.some((c) => usedIn(c)) ? "taken-row" : ""}"><td><div class="finder-team">${[...t.runs[0].c].sort((a, b) => Object.keys(ROLES).indexOf(roleOf(a)) - Object.keys(ROLES).indexOf(roleOf(b))).map((c) => `<span class="${picked.includes(c) ? "picked" : ""}" title="Add or remove ${c}" data-toggle="${c}">${icon(roleOf(c))}${short(c)}</span>`).join("")}</div></td><td><button type="button" class="finder-pick" data-team="${t.runs[0].c.join("|")}">Use</button></td><td>${hasRush(t.runs[0].c) ? "✓" : "✗"}</td><td class="num">${t.score ? `<span class="${t.score.n < 3 ? "finder-thin" : ""}" title="Based on ${t.score.n} comparable run(s)">${fmtPct(t.score.value)}</span>` : "–"}</td>
    <td class="num">${t.runs.length}</td><td class="num">${t.runs.filter((r) => r.k).length}</td></tr>`).join("")
    || `<tr><td colspan="6">Nobody has played this combination yet. Remove a pick to see alternatives.</td></tr>`;
}

provide("finder", () => (slots.some(Boolean) ? [...slots] : null));

export function renderFinder() {
  $("finder").addEventListener("click", (e) => {
    if (!e.target.closest("[data-load-team]")) return;
    slots.splice(0, 5, ...state.teams[state.active].map((m) => m.char || null));
    render();
  });
  refresh();
  document.addEventListener("teamchange", render);
  document.querySelector('[data-tab="finder"]').addEventListener("click", render);
  $("finder").addEventListener("click", (e) => {
    const th = e.target.closest("th[data-sort]");
    if (th) { sort = th.dataset.sort; render(); }
  });
  $("finder").addEventListener("click", (e) => {
    if (e.target.closest("[data-more]")) { allNext = !allNext; render(); }
  });
  $("finder-clear").addEventListener("click", () => { slots.fill(null); render(); });
  $("finder").addEventListener("click", (e) => {
    const el = e.target.closest("[data-info], [data-team], [data-toggle], [data-char], [data-role], [data-slot], [data-boss]");
    if (!el) return;
    const d = el.dataset;
    if (d.info) return showCharacter(d.info);
    if (d.char) return place(d.char);
    if (d.team) slots.splice(0, 5, ...d.team.split("|"));
    else if (d.toggle) {
      const i = slots.indexOf(d.toggle);
      if (i < 0) return place(d.toggle);
      slots[i] = null;
    } else if (d.boss) boss = d.boss;
    else if (d.role) role = d.role;
    else slots[d.slot] = null;
    render();
  });
  $("finder").addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", e.target.dataset?.char || e.target.dataset?.toggle || ""));
  $("finder-slots").addEventListener("dragover", (e) => e.preventDefault());
  $("finder-slots").addEventListener("drop", (e) => {
    e.preventDefault();
    const slot = e.target.closest("[data-slot]");
    if (slot) place(e.dataTransfer.getData("text/plain"), Number(slot.dataset.slot));
  });
  render();
}
