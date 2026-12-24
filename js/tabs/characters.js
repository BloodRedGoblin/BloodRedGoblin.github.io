import { ROLES } from "../config.js?v=14";
import { CHARACTERS, KEYWORDS } from "../characters.js?v=14";

let role = "All";
let selected = null;
const $ = (id) => document.getElementById(id);
const roleOf = (c) => Object.keys(ROLES).find((r) => ROLES[r].includes(c));
const icon = (r) => `<img src="assets/roles/${r.toLowerCase()}.png" alt="${r}">`;
const words = new RegExp(`\\b(${Object.keys(KEYWORDS).join("|")})\\b`, "g");
const mark = (t) => t.replace(words, (w) => `<abbr title="${KEYWORDS[w]}">${w}</abbr>`);

function sheet(name) {
  const c = CHARACTERS[name];
  if (!c) return `<h2>${name}</h2><p class="card-note">${roleOf(name)} · No sheet yet.</p>`;
  return `<h2>${name}</h2>
    <p>${c.rarity} · ${roleOf(name)} · Range ${c.range}</p>
    <div class="stage-badges">${c.keywords.map((k) => `<span class="pill">${k}</span>`).join("")}</div>
    <div class="char-stats">${Object.entries(c.stats).map(([k, v]) => `<div><span class="card-note">${k}</span><strong>${v}</strong></div>`).join("")}</div>
    <p class="card-note">${c.statsNote || ""}</p>
    ${c.kit.map((a) => `<div class="char-ability"><span class="card-note">${a.slot}</span><h3>${a.name}</h3><p>${mark(a.text)}</p>
      <details><summary>Level upgrades</summary><ul>${a.levels.map((l, i) => `<li>Lv. ${i + 2}: ${mark(l)}</li>`).join("")}</ul></details></div>`).join("")}`;
}

function render() {
  const q = $("char-search").value.trim().toLowerCase();
  $("char-roles").innerHTML = ["All", ...Object.keys(ROLES)].map((r) =>
    `<button type="button" class="finder-pick${r === role ? " active" : ""}" data-r="${r}">${r === "All" ? "" : icon(r)}${r}</button>`).join("");
  $("char-list").innerHTML = Object.values(ROLES).flat()
    .filter((c) => (role === "All" || roleOf(c) === role) && c.toLowerCase().includes(q))
    .sort()
    .map((c) => `<button type="button" class="finder-pick${c === selected ? " active" : ""}${CHARACTERS[c] ? "" : " faded"}" data-c="${c}">${icon(roleOf(c))}${c}</button>`).join("");
  $("char-sheet").hidden = !selected;
  if (selected) $("char-sheet").innerHTML = sheet(selected);
}

export function renderCharacters() {
  $("char-search").addEventListener("input", render);
  $("tab-characters").addEventListener("click", (e) => {
    const el = e.target.closest("[data-r], [data-c]");
    if (!el) return;
    if (el.dataset.r) role = el.dataset.r;
    else selected = el.dataset.c;
    render();
    if (el.dataset.c) $("char-sheet").scrollIntoView({ behavior: "smooth" });
  });
  render();
}
