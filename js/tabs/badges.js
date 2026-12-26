import { provide, sendBar } from "../core/team.js?v=39";
import { EFFECTS, SHOP_GEMS } from "./effects.js?v=39";
const $ = (id) => document.getElementById(id);
// Legendary and Epic: 1st effect | 2nd effect | blue effect. Rare: blue effect only.
const BADGES = {
  Legendary: { Avdol: "Onslaught|Shockwave|Advanced Attack", Caesar: "Penetration|Insight|Advanced Attack", Dio: "Echo|Awakening|Advanced Attack", Ermes: "Intimidation|Battle Zeal|Advanced Strength", Giorno: "Inspiration|Empower|Advanced Health", Iggy: "Protection|Covenant|Advanced Defense", "Joseph Joestar": "Preparation|Counter|Advanced Attack", Jotaro: "Star|Judgment|Advanced Strength", Kakyoin: "Hawk-Eye|Rupture|Advanced Attack", "Koichi Hirose": "Onslaught|Charge|Advanced Attack" },
  Epic: { "Akira Otoishi": "Impulse|Lethality|Intermediate Attack", Anubis: "Frenzy|Oppression|Intermediate Strength", Bucciarati: "Drain|Lethality|Intermediate Attack", "Hol Horse": "Anger|Focus|Intermediate Attack", "Johngalli A.": "Suppression|Focus|Intermediate Attack", Joseph: "Mortality|Surge|Intermediate Attack", "Keicho Nijimura": "Malice|Surge|Intermediate Attack", Kenzou: "Flurry|Lethality|Intermediate Attack", "Lisa Lisa": "Alert|Surge|Intermediate Attack", Mista: "Annihilation|Focus|Intermediate Attack", Rangler: "Fury|Oppression|Intermediate Strength", Santviento: "Revival|Monolith|Intermediate Defense", Secco: "Constitution|Monolith|Intermediate Defense", Speedwagon: "Barrier|Defensive Stance|Intermediate Health", Stroheim: "Mastery|Monolith|Intermediate Defense", Tarukus: "Mastery|Oppression|Intermediate Strength", Tonio: "Blessing|Leniency|Intermediate Health", Will: "Delay|Leniency|Intermediate Health" },
  Rare: { Blueford: "Basic Defense", Gwess: "Basic Health", "Leaky Eye Luca": "Basic Attack", Mariah: "Basic Attack", "Shigekiyo Yangu": "Basic Attack", Straizo: "Basic Strength" }
};
// arrows point to the middle: I ↘, II ↙, III ↗, IV ↖
const ARROWS = ["I ↘", "II ↙", "III ↗", "IV ↖"];
// in-game values per arrow (I-IV) and promotion step: "Attack Defense HP"
const T = (s) => s.split("/").map((arrow) => arrow.split(",").map((x) => x.split(" ").map(Number)));
const PATH = {
  Rare: { stars: ["b1", "b2", "b3", "p1", "p2"], unlock: ["Blue effect", "Stats only", "Stats only", "Stats only", "Max stats"],
    stats: T("83 41 2199,104 52 2749,130 65 3436,163 81 4295,204 102 5369/146 41 1256,183 52 1571,229 65 1963,286 81 2454,357 102 3068/83 73 1256,104 91 1571,130 114 1963,163 143 2454,204 178 3068/104 52 1571,130 65 1963,163 81 2454,204 102 3068,255 127 3835") },
  Epic: { stars: ["p1", "p2", "p3", "g1", "g2"], unlock: ["1st effect", "Blue effect", "Epic gem slot", "2nd effect", "I, III: legendary gem slot · II, IV: +1 on 2nd effect"],
    stats: T("163 81 4295,204 102 5369,255 127 6712,319 159 8390,399 199 10487/286 81 2454,357 102 3068,447 127 3835,559 159 4794,699 199 5993/163 143 2454,204 178 3068,255 223 3835,319 279 4794,399 349 5993/204 102 3068,255 127 3835,319 159 4794,399 199 5993,499 249 7491") },
  Legendary: { stars: ["g1", "g2", "g3", "r1"], unlock: ["1st + blue effect, epic gem slot", "+1 on 2nd effect", "Legendary gem slot", "+1 on 2nd effect"],
    stats: T("319 159 8390,399 199 10487,499 249 13109,624 312 16387/559 159 4794,699 199 5993,873 249 7491,1092 312 9364/319 279 4794,399 349 5993,499 436 7491,624 546 9364/399 199 5993,499 249 7491,624 312 9364,780 390 11705") }
};
const COLOR = { b: "#38bdf8", p: "#c084fc", g: "#fbbf24", r: "#f87171" };
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const stars = (s) => `<span style="color:${COLOR[s[0]]}">${"◆".repeat(Number(s[1]))}</span>`;

const KEY = "badge_build2";
let build = [null, null, null, null]; // {badge, step}
let gems = [null, null, null, null];  // kept separately, so badges and gems can be removed on their own
try { ({ build, gems } = JSON.parse(localStorage.getItem(KEY)) || { build, gems }); } catch {}
let slot = 0;
let all = true; // picks apply to all four slots
let range = null;

const rarityOf = (n) => Object.keys(BADGES).find((r) => n in BADGES[r]);
const keyOf = (effect, badge) => (effect === "Onslaught" && badge === "Koichi Hirose" ? "Onslaught Koichi" : effect);
const namesOf = (badge) => BADGES[rarityOf(badge)][badge].split("|").map((e) => keyOf(e, badge));
const icon = (key) => `assets/effects/${slug(key)}.png`;
const label = (key) => key.replace(" Koichi", "");

// gem slot: 0 none, 1 epic (purple gems), 2 legendary (both)
function gemSlot(i) {
  const p = build[i];
  if (!p) return 0;
  const r = rarityOf(p.badge);
  if (r === "Epic") return p.step >= 4 && i % 2 === 0 ? 2 : p.step >= 2 ? 1 : 0;
  return r === "Legendary" ? (p.step >= 2 ? 2 : 1) : 0;
}

const GEMS = new Map([
  ...["Epic", "Legendary"].flatMap((r) => Object.keys(BADGES[r]).map((b) => [namesOf(b)[0], r === "Legendary"])),
  ...Object.entries(SHOP_GEMS).map(([n, g]) => [n, !!g[2]])
]);
const fits = (i, gem) => gemSlot(i) >= (GEMS.get(gem) ? 2 : 1);

function parts(i) {
  const p = build[i];
  if (!p) return [];
  const names = namesOf(p.badge), s = p.step, r = rarityOf(p.badge);
  const out = r === "Rare" ? [[names[0], 1]]
    : r === "Epic" ? [[names[0], 1], [names[2], s >= 1 ? 1 : 0], [names[1], s >= 3 ? (s >= 4 && i % 2 ? 2 : 1) : 0]]
    : [[names[0], 1], [names[2], 1], [names[1], s >= 3 ? 2 : s >= 1 ? 1 : 0]];
  if (gems[i] && fits(i, gems[i])) out.push([gems[i], GEMS.get(gems[i]) ? 2 : 1]);
  return out.filter(([, n]) => n);
}

const typeOf = (key) => (EFFECTS[key]?.[0].match(/^([MR]):/) || [])[1];
const activeType = () => range || build.flatMap((p, i) => parts(i).map(([n]) => typeOf(n))).find(Boolean);
const why = (type) => {
  const active = activeType();
  if (!type || !active || type === active) return "";
  const word = { M: "Melee", R: "Ranged" };
  return `${word[type]} only, but ${range ? `you chose ${word[active]}` : `your build already uses a ${word[active]} effect`}`;
};

const describe = (key) => {
  const def = EFFECTS[key] || SHOP_GEMS[key];
  return def ? `<b>${label(key)}</b> <small>${GEMS.get(key) ? "legendary gem, counts 2" : "epic gem, counts 1"}</small>
    <p>${def[0].replace("{v}", "X")}</p><small>${def[1].map((v, i) => `<b>${i + 1}:</b> ${v}`).join(" · ")}</small>` : "";
};

let snapshot = null;
provide("badges", () => snapshot);

// count of an effect without the gems in the given slots
const have = (key, skip) => build.reduce((sum, p, i) => sum + parts(i).reduce((a, [n, c]) => a + (n === key ? c : 0), 0)
  - (skip.includes(i) && gems[i] === key && fits(i, key) ? (GEMS.get(key) ? 2 : 1) : 0), 0);
const full = (key, skip) => have(key, skip) >= ((EFFECTS[key] || SHOP_GEMS[key])?.[1].length || 4);

function summary() {
  const cols = build.map((p, i) => p && PATH[rarityOf(p.badge)].stats[i][p.step]);
  const total = [0, 1, 2].map((k) => cols.reduce((a, c) => a + (c ? c[k] : 0), 0));
  const cell = (v) => (v === undefined ? "–" : v.toLocaleString("en-US"));
  const count = new Map();
  build.forEach((p, i) => parts(i).forEach(([n, c]) => count.set(n, (count.get(n) || 0) + c)));
  const rows = [...count].map(([key, have]) => {
    const def = EFFECTS[key] || SHOP_GEMS[key];
    const cap = def ? def[1].length : 4;
    const n = Math.min(have, cap);
    return { key, n, cap, over: have - n, text: def ? def[0].replace("{v}", def[1][n - 1]) : "Values not yet known." };
  }).sort((a, b) => b.n / b.cap - a.n / a.cap);
  snapshot = rows.length ? { flat: total, icons: build.flatMap((p) => (p ? [`assets/badges/${slug(p.badge)}.png`] : [])),
    bonuses: rows.map((e) => `<b>${label(e.key)} ${e.n}/${e.cap}:</b> ${e.text}`) } : null;
  return `${rows.length ? sendBar("badges", "badges") : ""}<div class="table-wrap"><table class="stat-table"><thead><tr><th></th>${["I", "II", "III", "IV"].map((r) => `<th class="num">${r}</th>`).join("")}<th class="num">Total</th></tr></thead><tbody>
    ${["Attack", "Defense", "HP"].map((n, k) => `<tr><td>${n}</td>${cols.map((c) => `<td class="num">${cell(c?.[k])}</td>`).join("")}<td class="num"><strong>${cell(total[k])}</strong></td></tr>`).join("")}</tbody></table></div>
    ${rows.map((e) => `<div class="effect"><span class="ring" style="--lit:${(e.n / e.cap) * 360}deg;--seg:${360 / e.cap}deg"><img src="${icon(e.key)}" alt=""></span>
      <span><b>${label(e.key)}</b><small>${e.text}</small></span><strong>${e.n}/${e.cap}${e.over ? `<small>${e.over} wasted</small>` : ""}</strong></div>`).join("") || `<p class="card-note">Click a badge above to start.</p>`}`;
}

function render() {
  const p = build[slot];
  const path = p && PATH[rarityOf(p.badge)];
  $("badge-list").innerHTML = Object.entries(BADGES).map(([r, set]) => `<div class="badge-group"><h3 class="${r}">${r}</h3><div class="badge-pick">${Object.keys(set).map((b) => {
    const reason = why(namesOf(b).map(typeOf).find(Boolean));
    return `<button type="button" class="badge-tile${p?.badge === b ? " active" : ""}${reason ? " dim" : ""}" data-badge="${b}" title="${b}${reason ? ` — ${reason}` : ""}"><img src="assets/badges/${slug(b)}.png" alt="${b}"></button>`;
  }).join("")}</div></div>`).join("");

  const slots = build.map((q, i) => {
    const g = gemSlot(i), gem = gems[i] && fits(i, gems[i]) ? gems[i] : null;
    return `<button type="button" class="build-slot${all || i === slot ? " active" : ""}" data-slot="${i}" title="Edit only this slot"><small>${ARROWS[i]}</small>
      ${q ? `<img src="assets/badges/${slug(q.badge)}.png" alt="${q.badge}"><span>${stars(PATH[rarityOf(q.badge)].stars[q.step])}</span>` : "<span>+</span>"}
      ${g ? `<i class="socket${g === 2 ? " gold" : ""}">${gem ? `<img src="${icon(gem)}" alt="${gem}">` : ""}</i>` : ""}</button>`;
  }).join("");

  const gemRow = (gold) => `<div class="gem-group"><small class="${gold ? "Legendary" : "Epic"}">${gold ? "Legendary gems (gold slot)" : "Epic gems (any slot)"}</small><div class="badge-pick">${[...GEMS].filter(([, g]) => g === gold).map(([n]) => {
    const reason = why(typeOf(n)) || (p && gems[slot] !== n && full(n, all ? [0, 1, 2, 3] : [slot]) ? "Already at its limit, the gem would be wasted" : "") || (!p ? "Pick a badge first" : !fits(slot, n) ? (gemSlot(slot) ? "Needs a legendary gem slot" : "This badge has no gem slot at this step") : "");
    return `<button type="button" class="gem${gold ? " gold" : ""}${gems[slot] === n ? " active" : ""}${reason ? " dim" : ""}" data-gem="${n}" title="${label(n)}${reason ? ` — ${reason}` : ""}"><img src="${icon(n)}" alt="${n}"></button>`;
  }).join("")}</div></div>`;
  const act = (key, text) => `<button type="button" class="finder-pick" data-act="${key}">${text}</button>`;

  $("badge-detail").innerHTML = `<div class="card">
      <div class="scene-choice"><small>Apply to</small><button type="button" class="finder-pick${all ? " active" : ""}" data-all="1">All 4 slots</button><button type="button" class="finder-pick${all ? "" : " active"}" data-all="">One slot</button></div>
      <div class="scene-choice"><small>Character</small>${[["M", "Melee"], ["R", "Ranged"]].map(([k, t]) => `<button type="button" class="finder-pick${range === k ? " active" : ""}" data-range="${k}">${t}</button>`).join("")}</div>
      <div class="star-row">${p ? path.stars.map((x, i) => `<button type="button" class="finder-pick star-btn${p.step === i ? " active" : ""}" data-step="${i}">${stars(x)}</button>`).join("") : ""}</div>
      ${p ? `<ul class="unlocks">${path.stars.map((x, i) => `<li class="${i <= p.step ? "on" : ""}"><b>${stars(x)}</b> ${path.unlock[i]}</li>`).join("")}</ul>` : ""}
      <div class="build-grid">${slots}</div>
      <div class="scene-choice"><small>${all ? "Clear all 4" : `Clear ${ARROWS[slot]}`}</small>${act("badge", "Badges")}${act("gem", "Gems")}${act("both", "Everything")}</div>
      ${gemRow(false)}${gemRow(true)}
      <div id="gem-info" class="gem-info">${gems[slot] ? describe(gems[slot]) : "<small>Point at a gem to see what it does.</small>"}</div>
    </div><div class="card"><h2>Total</h2>${summary()}</div>`;
}

export function renderBadges() {
  const root = $("tab-badges");
  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-slot], [data-badge], [data-step], [data-gem], [data-act], [data-range], [data-all]");
    if (!el) return;
    const d = el.dataset, targets = all ? [0, 1, 2, 3] : [slot];
    if (d.all !== undefined) all = !!d.all;
    else if (d.slot) { slot = Number(d.slot); all = false; }
    else if (d.range) range = range === d.range ? null : d.range;
    else if (d.badge) targets.forEach((i) => {
      const old = build[i];
      build[i] = { badge: d.badge, step: old && rarityOf(old.badge) === rarityOf(d.badge) ? old.step : 0 };
    });
    else if (d.step) {
      const rarity = rarityOf(build[slot].badge);
      targets.forEach((i) => { if (build[i] && rarityOf(build[i].badge) === rarity) build[i] = { ...build[i], step: Number(d.step) }; });
    } else if (d.gem) {
      $("gem-info").innerHTML = describe(d.gem);
      const usable = targets.filter((i) => fits(i, d.gem));
      if (!usable.length) return;
      const remove = usable.every((i) => gems[i] === d.gem);
      if (remove) usable.forEach((i) => (gems[i] = null));
      else {
        usable.forEach((i) => (gems[i] = null));
        usable.forEach((i) => { if (!full(d.gem, [])) gems[i] = d.gem; });
      }
    } else targets.forEach((i) => {
      if (d.act !== "gem") build[i] = null;
      if (d.act !== "badge") gems[i] = null;
    });
    try { localStorage.setItem(KEY, JSON.stringify({ build, gems })); } catch {}
    render();
  });
  root.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-gem]");
    if (el) $("gem-info").innerHTML = describe(el.dataset.gem);
  });
  render();
}
