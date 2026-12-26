import { provide, sendBar } from "../core/team.js?v=39";
import { guildTags, scopeOf } from "../core/tags.js?v=39";
import { EDITS, UPGRADES } from "../upgrades.js?v=39";
import { ROLES, TEAMS } from "../config.js?v=39";
import { CHARACTERS, KEYWORDS } from "../characters.js?v=39";

let role = "All";
let guild = false;
let kitMode = "new";
let ultIndex = 0;
let showUnsure = false;
let selected = "Akira";
const $ = (id) => document.getElementById(id);
const roleOf = (c) => Object.keys(ROLES).find((r) => ROLES[r].includes(c));
const icon = (r) => `<img src="assets/roles/${r.toLowerCase()}.png" alt="${r}">`;
// longest first, so "Effect Res Down" wins over shorter terms
const words = new RegExp(`\\b(${Object.keys(KEYWORDS).sort((a, b) => b.length - a.length).join("|")})\\b`, "g");
const attr = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const mark = (t) => t.replace(words, (w) => `<abbr data-tip="${attr(KEYWORDS[w])}">${w}</abbr>`);

const fullName = (n) => CHARACTERS[n]?.fullName || n;
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]/g, "");

const ALT_ICONS = ["bubblelenses", "directhit", "youveangeredme", "lifecreation", "zipperspace", "cutthroughthedarkness", "bubblecuttergliding", "timeerasure", "hypersonicharpoon"];
// ability slot -> icon number cut from the screenshot (max passive has none)
const skillIcon = (name, slot, ability = "") => {
  const alt = ability.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (slot.startsWith("Max")) return `<img src="assets/skills/star.png" alt="6★">`;
  if (ALT_ICONS.includes(alt)) return `<img src="assets/skills/alt_${alt}.png" alt="">`;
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

// one ability field (lv 1 = text) as old kit, SSR kit or colored comparison
function field(name, a, lv) {
  const old = (lv === 1 ? a.text : a.levels[lv - 2]) || "";
  const change = UPGRADES[name]?.[a.name]?.[lv];
  let str = EDITS[name]?.[a.name]?.[lv];
  if (!str) str = !change ? old : change.startsWith("Now: ") ? `[-${old}-] [+${change.slice(5)}+]` : `${old} [+${change}+]`;
  const cd = str.match(/Cooldown (?:\[[^\]]*\]|\d)+ s\./);
  if (cd && lv === 1) str = `${str.replace(cd[0], "").replace(/\s{2,}/g, " ").trim()} ${cd[0]}`;
  const long = str.length > 190;
  return str.split(/(\[[-+<>].*?[-+<>]\])/).map((part) => {
    const m = part.match(/^\[([-+<>])(.*)[-+<>]\]$/);
    if (!m) return lines(part, lv === 1 && long, lv === 1);
    const [, type, text] = m;
    if (kitMode === "compare") return `<span class="d d${{ "-": "del", "+": "add", "<": "from", ">": "to" }[type]}">${lines(text, lv === 1 && long, lv === 1)}</span>`;
    return (kitMode === "old" ? "-<" : "+>").includes(type) ? lines(text, lv === 1 && long, lv === 1) : "";
  }).join("");
}

// one sentence per line; numbers stand out (base text only, not the level lines)
const lines = (t, breaks, numbers = breaks) => {
  let out = breaks ? t.replace(/\.\s+(?=[A-Z]|$)/g, ".\u0001") : t;
  if (numbers) out = out.replace(/\d+(?:[.,]\d+)*(?:%| s\b| tiles?\b)?/g, "\u0002$&\u0003");
  return mark(out).replace(/\u0001/g, '<i class="sb"></i>').replace(/\u0002/g, '<b class="num">').replace(/\u0003/g, "</b>");
};

const hasUpgrade = (name, c) => !["Dio", "Vanilla Ice"].includes(name) && (UPGRADES[name] || c.kit.some((a) => a.slot.startsWith("Max")));

function abilityBody(name, a) {
  if (a.slot.startsWith("Max")) {
    const text = lines(a.text, false, true) + `<i class="sb"></i><small class="card-note">Legendary also gives HP, Attack and Defense +10%.</small>`;
    return `<p>${kitMode === "compare" && hasUpgrade(name, CHARACTERS[name]) ? `<span class="d dadd">${text}</span>` : text}</p>`;
  }
  const last = Math.max(a.levels.length + 1, ...Object.keys(UPGRADES[name]?.[a.name] || {}).map(Number));
  let html = `<p>${field(name, a, 1)}</p>`;
  for (let lv = 2; lv <= last; lv++) {
    const text = field(name, a, lv);
    if (text.trim()) html += `<p class="char-level"><b>Lv. ${lv}</b> ${text}</p>`;
  }
  return html + (a.note ? `<p class="char-note">${a.note}</p>` : "");
}

function ultSwitch(c, a) {
  const ults = c.kit.filter((k) => k.slot.startsWith("Ultimate"));
  if (ults.length < 2 || !a.slot.startsWith("Ultimate")) return "";
  return `<div class="segmented ult-switch">${ults.map((u, i) => `<button type="button" class="${u === a ? "active" : ""}" data-ult="${i}">${u.name}</button>`).join("")}</div>`;
}
const shownUlt = (c, a) => !a.slot.startsWith("Ultimate") || c.kit.filter((k) => k.slot.startsWith("Ultimate"))[ultIndex] === a || c.kit.filter((k) => k.slot.startsWith("Ultimate")).length < 2;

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
    ${sendBar("char", "character")}
    <div class="kit-bar"><h3>Abilities</h3>
      ${hasUpgrade(name, c) ? `<div class="segmented">${[["new", "SSR kit"], ["old", "Before upgrade"], ["compare", "Compare"]].map(([k, l]) => `<button type="button" class="${kitMode === k ? "active" : ""}" data-kit="${k}">${l}</button>`).join("")}</div>` : ""}
      <label class="switch"><input type="checkbox" id="char-unsure" ${showUnsure ? "checked" : ""}><i></i>Show unconfirmed targets</label></div>
    ${kitMode === "compare" && hasUpgrade(name, c) ? `<p class="card-note"><span class="d ddel">removed</span> <span class="d dadd">added</span> <span class="d dfrom">moved from here</span> <span class="d dto">moved to here</span></p>` : ""}
    <div class="char-kit">${c.kit.filter((a) => !(kitMode === "old" && a.slot.startsWith("Max") && hasUpgrade(name, c))).filter((a) => shownUlt(c, a)).map((a) => `<div class="char-ability${a.slot.startsWith("Max") ? " max" : ""}">${ultSwitch(c, a)}<div class="char-ability-head">${scopeTag(name, a)}${skillIcon(name, a.slot, a.name)}<div><span class="card-note">${a.slot}</span>${a.name ? `<h3>${a.name}</h3>` : ""}</div></div>${abilityBody(name, a)}</div>`).join("")}</div>`;
}

function render() {
  const q = $("char-search").value.trim().toLowerCase();
  $("char-roles").innerHTML = ["All", ...Object.keys(ROLES)].map((r) =>
    `<button type="button" class="finder-pick${r === role ? " active" : ""}" data-r="${r}">${r === "All" ? "" : icon(r)}${r}</button>`).join("");
  $("char-reset").disabled = !q;
  const hits = Object.values(ROLES).flat()
    .filter((c) => role === "All" || roleOf(c) === role);
  const found = new Set(q ? hits.filter((c) => haystack(c).includes(q)) : []);
  if (found.size && !found.has(selected)) selected = [...found].sort()[0];
  $("char-list").innerHTML = hits
    .sort((a, b) => found.has(b) - found.has(a) || fullName(a).localeCompare(fullName(b)))
    .map((c) => `<button type="button" class="finder-pick${c === selected ? " active" : ""}${found.has(c) ? " hit" : q ? " faded" : ""}" data-c="${c}">${icon(roleOf(c))}${fullName(c)}</button>`).join("");
  $("char-sheet").hidden = !selected;
  if (selected) $("char-sheet").innerHTML = sheet(selected);
  highlight($("char-sheet"), q);
  
}

export function showCharacter(name) {
  selected = name;
  role = "All";
  $("char-search").value = "";
  document.querySelector('[data-tab="characters"]').click();
  render();
}

function bindTooltip() {
  const tip = document.body.appendChild(Object.assign(document.createElement("div"), { className: "kw-tip", hidden: true }));
  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest("abbr[data-tip]");
    tip.hidden = !el;
    if (!el) return;
    const [head, ...rest] = el.dataset.tip.split(": ");
    tip.replaceChildren(...[["b", el.textContent], ["em", head], ["span", rest.join(": ")]].map(([tag, text]) => Object.assign(document.createElement(tag), { textContent: text })));
    const r = el.getBoundingClientRect();
    tip.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - tip.offsetWidth - 8))}px`;
    tip.style.top = `${r.bottom + tip.offsetHeight + 8 > window.innerHeight ? r.top - tip.offsetHeight - 6 : r.bottom + 6}px`;
  });
}

provide("char", () => selected);

export function renderCharacters() {
  bindTooltip();
  $("char-search").addEventListener("input", render);
  $("char-reset").addEventListener("click", () => { $("char-search").value = ""; render(); });
  $("tab-characters").addEventListener("click", (e) => {
    if (e.target.id === "char-unsure") { showUnsure = e.target.checked; return render(); }
    const ult = e.target.closest("[data-ult]");
    if (ult) { ultIndex = Number(ult.dataset.ult); return render(); }
    const kit = e.target.closest("[data-kit]");
    if (kit) { kitMode = kit.dataset.kit; return render(); }
    const kw = e.target.closest("[data-kw]");
    if (kw) { guild = kw.dataset.kw === "guild"; return render(); }
    const el = e.target.closest("[data-r], [data-c]");
    if (!el) return;
    if (el.dataset.r) role = el.dataset.r;
    else { selected = el.dataset.c; ultIndex = 0; }
    render();
    if (el.dataset.c) {
      $("char-sheet").scrollTop = 0;
      if (window.matchMedia("(max-width: 800px)").matches) $("char-sheet").scrollIntoView({ behavior: "smooth" });
    }
  });
  render();
}
