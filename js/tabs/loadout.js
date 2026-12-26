import { team, save } from "../core/team.js?v=39";
import { CHARACTERS } from "../characters.js?v=39";
import { TEAMS, ROLES } from "../config.js?v=39";

const $ = (id) => document.getElementById(id);
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]/g, "");
const roleOf = (c) => Object.keys(ROLES).find((r) => ROLES[r].includes(c));
const num = (v) => Math.round(v).toLocaleString("en-US");
const baseStats = (c) => ["Attack", "Defense", "HP"].map((n) => Number((CHARACTERS[c]?.stats[`${n} (Lv. 100)`] || "").replace(/,/g, "")) || 0);

function card(m, i) {
  const names = Object.values(ROLES).flat().sort();
  const base = m.char ? baseStats(m.char) : [0, 0, 0];
  const flat = [m.scenes, m.badges].map((x) => x?.flat || [0, 0, 0]);
  const block = (title, x, kind) => `<div class="load-block"><small>${title}</small>${x
    ? `<div>${x.icons.map((src) => `<img src="${src}" alt="">`).join("")}</div>${x.bonuses.map((b) => `<p>${b}</p>`).join("")}<button type="button" class="finder-pick" data-clear="${kind}" data-i="${i}">Remove</button>`
    : `<p class="card-note">Send from the ${title} page.</p>`}</div>`;
  return `<div class="card load-card">
    <div class="load-head">${m.char ? `<img src="assets/faces/${slug(m.char)}.jpg" alt="">` : `<span>${i + 1}</span>`}
      <select data-i="${i}"><option value="">Slot ${i + 1}: character…</option>${names.map((n) => `<option${n === m.char ? " selected" : ""}>${n}</option>`).join("")}</select></div>
    <table><thead><tr><th></th><th class="num">ATK</th><th class="num">DEF</th><th class="num">HP</th></tr></thead><tbody>
      ${[["Base", base], ["Scenes", flat[0]], ["Badges", flat[1]], ["Sum", base.map((v, k) => v + flat[0][k] + flat[1][k])]]
        .map(([n, row]) => `<tr><td>${n}</td>${row.map((v) => `<td class="num">${v ? num(v) : "–"}</td>`).join("")}</tr>`).join("")}</tbody></table>
    ${CHARACTERS[m.char]?.oldStats ? `<p class="card-note">⚠ Base stats from before the SSR upgrade.</p>` : ""}
    ${block("Scenes", m.scenes, "scenes")}${block("Badges", m.badges, "badges")}</div>`;
}

function render() {
  const chars = team.map((m) => m.char).filter(Boolean);
  const roles = new Set(chars.map(roleOf)).size;
  const groups = TEAMS.filter((t) => t.members.filter((c) => chars.includes(c)).length >= t.min);
  $("load-summary").innerHTML = `<b>Rush ${roles >= 3 ? "✓" : "✗"}</b> ${roles}/3 roles ${groups.map((t) => `<span class="pill" title="${t.effect}">${t.name}</span>`).join(" ")}
    <p class="card-note">Not checked in game. Sum adds flat values only; percentage bonuses are listed separately and are not included.</p>`;
  $("load-cards").innerHTML = team.map(card).join("");
}

export function renderLoadout() {
  const root = $("tab-loadout");
  root.addEventListener("change", (e) => { team[e.target.dataset.i].char = e.target.value; save(); render(); });
  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-clear]");
    if (!el) return;
    delete team[el.dataset.i][el.dataset.clear];
    save();
    render();
  });
  document.querySelector('[data-tab="loadout"]').addEventListener("click", render);
  render();
}
