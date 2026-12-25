import { guildTags, scopeOf } from "../core/tags.js?v=25";
import { ROLES, TEAMS } from "../config.js?v=25";
import { CHARACTERS, KEYWORDS } from "../characters.js?v=25";

let role = "All";
let guild = false;
let showUnsure = false;
let selected = "Akira";
const $ = (id) => document.getElementById(id);
const roleOf = (c) => Object.keys(ROLES).find((r) => ROLES[r].includes(c));
const icon = (r) => `<img src="assets/roles/${r.toLowerCase()}.png" alt="${r}">`;
// longest first, so "Effect Res Down" wins over shorter terms
const words = new RegExp(`\\b(${Object.keys(KEYWORDS).sort((a, b) => b.length - a.length).join("|")})\\b`, "g");
const attr = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const mark = (t) => t.replace(words, (w) => `<abbr title="${attr(KEYWORDS[w])}">${w}</abbr>`);

const fullName = (n) => CHARACTERS[n]?.fullName || n;
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]/g, "");

// ability slot -> icon number cut from the screenshot (max passive has none)
const skillIcon = (name, slot) => {
  const i = slot.startsWith("Ultimate") ? 0 : slot.startsWith("Skill") ? 1 : Number(slot.match(/^Passive (\d)/)?.[1] || -2) + 1;
  return i < 0 ? "" : `<img src="assets/skills/${slug(name)}_${i}.png" alt="" onerror="this.remove()">`;
};

// everything the search looks through
const haystack = (n) => {
  const c = CHARACTERS[n] || {};
  return [n, c.fullName, ...(c.keywords || []), ...(c.kit || []).flatMap((a) => [a.name, a.text, ...a.levels])].join("\n").toLowerCase();
};

function highlight(root, q) {
  if (!q) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const i = node.textContent.toLowerCase().indexOf(q);
    if (i < 0) return;
    const hit = node.splitText(i);
    hit.splitText(q.length);
    const m = document.createElement("mark");
    hit.replaceWith(m);
    m.append(hit);
  });
}

function keywordPills(name, c) {
  const { tags, auto } = guild ? guildTags(name) : { tags: c.keywords, auto: false };
  const cls = guild ? `pill pill-guild${auto ? " pill-auto" : ""}` : "pill";
  return `<div class="stage-badges">${tags.map((k) => `<span class="${cls}">${k}</span>`).join("")}${auto ? `<small class="card-note">auto draft</small>` : ""}</div>`;
}

function scopeTag(name, a) {
  if (a.slot.startsWith("Max")) return "";
  const { label, sure } = scopeOf(name, a);
  return sure || showUnsure ? `<span class="scope${sure ? "" : " unsure"}">${label}</span>` : "";
}

function sheet(name) {
  const c = CHARACTERS[name];
  if (!c) return `<h2>${name}</h2><p class="card-note">${roleOf(name)} · No sheet yet.</p>`;
  const groups = TEAMS.filter((t) => t.members.includes(name)).map((t) => `<span class="group-chip" tabindex="0">
      <img src="assets/groups/${t.id}.png" alt="">${t.name}
      <span class="group-tip"><b>${t.name}</b><em>Team bonus with ${t.min}+ members</em><strong>${t.effect}</strong><span class="group-faces">${t.members.map((m) => `<img src="assets/faces/${slug(m)}.jpg" alt="${fullName(m)}" title="${fullName(m)}" class="${m === name ? "me" : ""}">`).join("")}</span></span></span>`).join("");
  return `<div class="char-head">
      <img src="assets/portraits/${slug(name)}.jpg" alt="${name}" onerror="this.remove()">
      <div class="char-id">
        <h2>${c.fullName || name}</h2>
        <div class="char-meta">${[c.rarity, roleOf(name), c.range && `Range ${c.range}`].filter(Boolean).map((x) => `<span>${x}</span>`).join("")}</div>
        <div class="char-section"><span class="char-label">Character tags</span>
          <div class="segmented">
            <button type="button" class="${guild ? "" : "active"}" data-kw="game">In-game</button>
            <button type="button" class="wip${guild ? " active" : ""}" data-kw="guild" title="Work in progress">Guild</button>
          </div></div>
        ${keywordPills(name, c)}
        ${groups ? `<div class="char-section"><span class="char-label">Team groups</span></div><div class="char-groups">${groups}</div>` : ""}
      </div>
    </div>
    ${c.oldStats ? `<p class="char-warn">⚠ Base stats are the old values from before the SSR upgrade.</p>` : ""}
    <div class="char-stats">${Object.entries(c.stats).map(([k, v]) => `<div><span class="card-note">${k}</span><strong>${v}</strong></div>`).join("")}</div>
    <p class="card-note">${c.statsNote || ""}</p>
    <div class="kit-bar"><h3>Abilities</h3>
      <label class="switch"><input type="checkbox" id="char-unsure" ${showUnsure ? "checked" : ""}><i></i>Show unconfirmed targets</label></div>
    <div class="char-kit">${c.kit.map((a) => `<div class="char-ability"><div class="char-ability-head">${scopeTag(name, a)}${skillIcon(name, a.slot)}<div><span class="card-note">${a.slot}</span>${a.name ? `<h3>${a.name}</h3>` : ""}</div></div><p>${mark(a.text)}</p>
      ${a.levels.map((l, i) => `<p class="char-level"><b>Lv. ${i + 2}</b> ${mark(l)}</p>`).join("")}</div>`).join("")}</div>`;
}

function render() {
  const q = $("char-search").value.trim().toLowerCase();
  $("char-roles").innerHTML = ["All", ...Object.keys(ROLES)].map((r) =>
    `<button type="button" class="finder-pick${r === role ? " active" : ""}" data-r="${r}">${r === "All" ? "" : icon(r)}${r}</button>`).join("");
  $("char-reset").disabled = !q;
  const hits = Object.values(ROLES).flat()
    .filter((c) => (role === "All" || roleOf(c) === role) && haystack(c).includes(q));
  if (q && hits.length && !hits.includes(selected)) selected = [...hits].sort()[0];
  $("char-list").innerHTML = hits
    .sort((a, b) => fullName(a).localeCompare(fullName(b)))
    .map((c) => `<button type="button" class="finder-pick${c === selected ? " active" : ""}${CHARACTERS[c] ? "" : " faded"}" data-c="${c}">${icon(roleOf(c))}${fullName(c)}</button>`).join("");
  $("char-sheet").hidden = !selected;
  if (selected) $("char-sheet").innerHTML = sheet(selected);
  highlight($("char-sheet"), q);
  if (q && !hits.length) $("char-list").innerHTML = `<p class="card-note">No match in this role.</p>`;
}

export function showCharacter(name) {
  selected = name;
  role = "All";
  $("char-search").value = "";
  document.querySelector('[data-tab="characters"]').click();
  render();
}

export function renderCharacters() {
  $("char-search").addEventListener("input", render);
  $("char-reset").addEventListener("click", () => { $("char-search").value = ""; render(); });
  $("tab-characters").addEventListener("click", (e) => {
    if (e.target.id === "char-unsure") { showUnsure = e.target.checked; return render(); }
    const kw = e.target.closest("[data-kw]");
    if (kw) { guild = kw.dataset.kw === "guild"; return render(); }
    const el = e.target.closest("[data-r], [data-c]");
    if (!el) return;
    if (el.dataset.r) role = el.dataset.r;
    else selected = el.dataset.c;
    render();
    if (el.dataset.c) $("char-sheet").scrollTop = 0;
  });
  render();
}
