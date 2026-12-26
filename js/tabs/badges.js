import { EFFECTS, SHOP_GEMS } from "./effects.js?v=35";
const $ = (id) => document.getElementById(id);
// Legendary and Epic: 1st effect | 2nd effect | blue effect. Rare: blue effect only.
const BADGES = {
  Legendary: { Avdol: "Onslaught|Shockwave|Advanced Attack", Caesar: "Penetration|Insight|Advanced Attack", Dio: "Echo|Awakening|Advanced Attack", Ermes: "Intimidation|Battle Zeal|Advanced Strength", Giorno: "Inspiration|Empower|Advanced Health", Iggy: "Protection|Covenant|Advanced Defense", "Joseph Joestar": "Preparation|Counter|Advanced Attack", Jotaro: "Star|Judgment|Advanced Strength", Kakyoin: "Hawk-Eye|Rupture|Advanced Attack", "Koichi Hirose": "Onslaught|Charge|Advanced Attack" },
  Epic: { "Akira Otoishi": "Impulse|Lethality|Intermediate Attack", Anubis: "Frenzy|Oppression|Intermediate Strength", Bucciarati: "Drain|Lethality|Intermediate Attack", "Hol Horse": "Anger|Focus|Intermediate Attack", "Johngalli A.": "Suppression|Focus|Intermediate Attack", Joseph: "Mortality|Surge|Intermediate Attack", "Keicho Nijimura": "Malice|Surge|Intermediate Attack", Kenzou: "Flurry|Lethality|Intermediate Attack", "Lisa Lisa": "Alert|Surge|Intermediate Attack", Mista: "Annihilation|Focus|Intermediate Attack", Rangler: "Fury|Oppression|Intermediate Strength", Santviento: "Revival|Monolith|Intermediate Defense", Secco: "Constitution|Monolith|Intermediate Defense", Speedwagon: "Barrier|Defensive Stance|Intermediate Health", Stroheim: "Mastery|Monolith|Intermediate Defense", Tarukus: "Mastery|Oppression|Intermediate Strength", Tonio: "Blessing|Leniency|Intermediate Health", Will: "Delay|Leniency|Intermediate Health" },
  Rare: { Blueford: "Basic Defense", Gwess: "Basic Health", "Leaky Eye Luca": "Basic Attack", Mariah: "Basic Attack", "Shigekiyo Yangu": "Basic Attack", Straizo: "Basic Strength" }
};
// arrow I-IV: bottom right, bottom left, top right, top left. Values are [Attack, Defense, HP].
const ARROWS = ["I ↘", "II ↙", "III ↗", "IV ↖"];
const PATH = {
  Rare: { stars: ["b1", "b2", "b3", "p1", "p2"], unlock: ["Blue effect", "Higher stats", "Higher stats", "Higher stats", "Maximum stats"], factor: 2.442,
    start: [[83, 41, 2199], [145, 41, 1256], [83, 72, 1256], [104, 51, 1571]] },
  Epic: { stars: ["p1", "p2", "p3", "g1", "g2"], unlock: ["1st effect", "Blue effect", "Epic gem slot", "2nd effect", "I and III: legendary gem slot · II and IV: +1 on 2nd effect"], factor: 2.442,
    start: [[163, 81, 4295], [286, 81, 2454], [163, 143, 2454], [204, 102, 3068]] },
  Legendary: { stars: ["g1", "g2", "g3", "r1"], unlock: ["1st effect, blue effect, epic gem slot", "+1 on 2nd effect", "Legendary gem slot", "+1 on 2nd effect"], factor: 1.953,
    start: [[319, 159, 8390], [559, 159, 4794], [319, 279, 4794], [399, 199, 5993]] }
};
const COLOR = { b: "#38bdf8", p: "#c084fc", g: "#fbbf24", r: "#f87171" };
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const stars = (s) => `<span style="color:${COLOR[s[0]]}">${"◆".repeat(Number(s[1]))}</span>`;
const KEY = "badge_build";
let build = [null, null, null, null];
try { build = JSON.parse(localStorage.getItem(KEY)) || build; } catch {}
let slot = 0;

const rarityOf = (n) => Object.keys(BADGES).find((r) => n in BADGES[r]);
const keyOf = (effect, badge) => (effect === "Onslaught" && badge === "Koichi Hirose" ? "Onslaught Koichi" : effect);
const namesOf = (badge) => BADGES[rarityOf(badge)][badge].split("|").map((e) => keyOf(e, badge));
const icon = (key) => `assets/effects/${slug(key)}.png`;

// gem slot of a piece: 0 none, 1 epic (purple gems), 2 legendary (both)
function gemSlot(p, i) {
  const r = rarityOf(p.badge);
  if (r === "Epic") return p.step >= 4 && i % 2 === 0 ? 2 : p.step >= 2 ? 1 : 0;
  return r === "Legendary" ? (p.step >= 2 ? 2 : 1) : 0;
}

// all gems: first effect of every epic/legendary badge plus the shop gems
const GEMS = new Map([
  ...["Epic", "Legendary"].flatMap((r) => Object.keys(BADGES[r]).map((b) => [namesOf(b)[0], r === "Legendary"])),
  ...Object.entries(SHOP_GEMS).map(([n, g]) => [n, !!g[2]])
]);

function parts(p, i) {
  const names = namesOf(p.badge), s = p.step, r = rarityOf(p.badge);
  const out = r === "Rare" ? [[names[0], 1]]
    : r === "Epic" ? [[names[0], 1], [names[2], s >= 1 ? 1 : 0], [names[1], s >= 3 ? (s >= 4 && i % 2 ? 2 : 1) : 0]]
    : [[names[0], 1], [names[2], 1], [names[1], s >= 3 ? 2 : s >= 1 ? 1 : 0]];
  if (p.gem && GEMS.has(p.gem) && gemSlot(p, i) >= (GEMS.get(p.gem) ? 2 : 1)) out.push([p.gem, GEMS.get(p.gem) ? 2 : 1]);
  return out.filter(([, n]) => n);
}

function summary() {
  const stats = [0, 0, 0], count = new Map();
  let between = false;
  build.forEach((p, i) => {
    if (!p) return;
    const path = PATH[rarityOf(p.badge)];
    const max = p.step === path.stars.length - 1;
    if (p.step && !max) between = true;
    path.start[i].forEach((v, k) => (stats[k] += Math.round(max ? v * path.factor : v)));
    parts(p, i).forEach(([n, c]) => count.set(n, (count.get(n) || 0) + c));
  });
  const rows = [...count].map(([key, have]) => {
    const def = EFFECTS[key] || SHOP_GEMS[key];
    const cap = def ? def[1].length : 4;
    const n = Math.min(have, cap);
    return { key, n, cap, over: have - n, text: def ? def[0].replace("{v}", def[1][n - 1]) : "Values not yet known." };
  }).sort((a, b) => b.n / b.cap - a.n / a.cap);
  const cols = build.map((p, i) => {
    if (!p) return null;
    const path = PATH[rarityOf(p.badge)];
    return path.start[i].map((v) => Math.round(p.step === path.stars.length - 1 ? v * path.factor : v));
  });
  const cell = (v) => (v === null ? "–" : v.toLocaleString("en-US"));
  return `<div class="table-wrap"><table class="stat-table"><thead><tr><th></th>${["I", "II", "III", "IV"].map((r) => `<th class="num">${r}</th>`).join("")}<th class="num">Total</th></tr></thead><tbody>
    ${["Attack", "Defense", "HP"].map((n, k) => `<tr><td>${n}</td>${cols.map((c) => `<td class="num">${cell(c ? c[k] : null)}</td>`).join("")}<td class="num"><strong>${cell(stats[k])}</strong></td></tr>`).join("")}</tbody></table></div>
    ${between ? `<p class="card-note">Stats between first star and max are unknown; those pieces count with their start values.</p>` : ""}
    ${rows.map((e) => `<div class="effect"><span class="ring" style="--lit:${(e.n / e.cap) * 360}deg;--seg:${360 / e.cap}deg"><img src="${icon(e.key)}" alt=""></span>
      <span><b>${e.key.replace(" Koichi", "")}</b><small>${e.text}</small></span><strong>${e.n}/${e.cap}${e.over ? `<small>${e.over} wasted</small>` : ""}</strong></div>`).join("") || `<p class="card-note">Pick a badge for a slot.</p>`}`;
}

let range = null; // "M" or "R", chosen by the player

const typeOf = (key) => (EFFECTS[key]?.[0].match(/^([MR]):/) || [])[1];
const badgeType = (b) => namesOf(b).map(typeOf).find(Boolean);
// the chosen filter wins, otherwise whatever is already equipped decides
const activeType = () => range || build.flatMap((p, i) => (p ? parts(p, i).map(([n]) => typeOf(n)) : [])).find(Boolean);
const clash = (type) => type && activeType() && type !== activeType();

const describe = (key) => {
  const def = EFFECTS[key] || SHOP_GEMS[key];
  if (!def) return "";
  const gold = GEMS.get(key);
  return `<b>${key.replace(" Koichi", "")}</b> <small>${gold ? "gold gem, counts 2" : "purple gem, counts 1"}</small>
    <p>${def[0].replace("{v}", "X")}</p><small>${def[1].map((v, i) => `<b>${i + 1}:</b> ${v}`).join(" · ")}</small>`;
};

function render() {
  const p = build[slot];
  const gs = p ? gemSlot(p, slot) : 0;
  $("badge-list").innerHTML = Object.entries(BADGES).map(([r, set]) => `<div class="badge-group"><h3 class="${r}">${r}</h3><div class="badge-pick">${Object.keys(set).map((b) =>
    `<button type="button" class="badge-tile${p?.badge === b ? " active" : ""}${clash(badgeType(b)) ? " dim" : ""}" data-badge="${b}" title="${b}"><img src="assets/badges/${slug(b)}.png" alt="${b}"></button>`).join("")}</div></div>`).join("");

  const stepRow = p
    ? PATH[rarityOf(p.badge)].stars.map((x, i) => `<button type="button" class="finder-pick star-btn${p.step === i ? " active" : ""}" data-step="${i}" title="${PATH[rarityOf(p.badge)].unlock[i]}">${stars(x)}</button>`).join("")
    : `<small class="card-note">Pick a badge for slot ${ARROWS[slot]}.</small>`;
  const slots = build.map((q, i) => {
    const g = q ? gemSlot(q, i) : 0;
    const gem = g && q.gem && g >= (GEMS.get(q.gem) ? 2 : 1) ? q.gem : null;
    return `<button type="button" class="build-slot${i === slot ? " active" : ""}" data-slot="${i}"><small>${ARROWS[i]}</small>
      ${q ? `<img src="assets/badges/${slug(q.badge)}.png" alt="${q.badge}"><span>${stars(PATH[rarityOf(q.badge)].stars[q.step])}</span>` : "<span>+</span>"}
      ${g ? `<i class="socket${g === 2 ? " gold" : ""}${gem ? " filled" : ""}">${gem ? `<img src="${icon(gem)}" alt="${gem}">` : ""}</i>` : ""}</button>`;
  }).join("");
  const action = (key, label, on) => `<button type="button" class="finder-pick" data-act="${key}" ${on ? "" : "disabled"}>${label}</button>`;
  const gems = [...GEMS].map(([n, gold]) => {
    const usable = gs >= (gold ? 2 : 1) && !clash(typeOf(n));
    return `<button type="button" class="gem${gold ? " gold" : ""}${p?.gem === n ? " active" : ""}${usable ? "" : " dim"}" data-gem="${n}"><img src="${icon(n)}" alt="${n}"></button>`;
  }).join("");

  $("badge-detail").innerHTML = `<div class="card">
      <div class="scene-choice"><small>Character</small>${[["M", "Melee"], ["R", "Ranged"]].map(([k, l]) => `<button type="button" class="finder-pick${range === k ? " active" : ""}" data-range="${k}">${l}</button>`).join("")}</div>
      <div class="star-row">${stepRow}</div>
      <div class="build-grid">${slots}</div>
      <div class="scene-choice">${action("badge", "Copy badge to all", p)}${action("gem", "Copy gem to all", p?.gem)}${action("remove", "Remove", p)}${action("clear", "Clear all", build.some(Boolean))}</div>
      <h3 class="gem-title">Gems ${p && !gs ? "<small>(this badge has no gem slot yet)</small>" : ""}</h3>
      <div class="badge-pick">${gems}</div>
      <div id="gem-info" class="gem-info">${p?.gem ? describe(p.gem) : "<small>Point at a gem to see what it does.</small>"}</div>
    </div><div class="card"><h2>Total</h2>${summary()}</div>`;
}

export function renderBadges() {
  const root = $("tab-badges");
  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-slot], [data-badge], [data-step], [data-gem], [data-act], [data-range]");
    if (!el) return;
    const d = el.dataset, p = build[slot];
    if (d.slot) slot = Number(d.slot);
    else if (d.range) range = range === d.range ? null : d.range;
    else if (d.badge) build[slot] = { badge: d.badge, step: p && rarityOf(p.badge) === rarityOf(d.badge) ? p.step : 0, gem: p?.gem || null };
    else if (d.step) p.step = Number(d.step);
    else if (d.gem) {
      $("gem-info").innerHTML = describe(d.gem);
      if (!p || gemSlot(p, slot) < (GEMS.get(d.gem) ? 2 : 1)) return;
      p.gem = p.gem === d.gem ? null : d.gem;
    } else if (d.act === "badge") build = build.map((q) => ({ badge: p.badge, step: p.step, gem: q?.gem || null }));
    else if (d.act === "gem") build = build.map((q) => q && { ...q, gem: p.gem });
    else if (d.act === "remove") build[slot] = null;
    else build = [null, null, null, null];
    try { localStorage.setItem(KEY, JSON.stringify(build)); } catch {}
    render();
  });
  root.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-gem]");
    if (el) $("gem-info").innerHTML = describe(el.dataset.gem);
  });
  render();
}
