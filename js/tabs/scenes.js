import { provide, sendBar } from "../core/team.js?v=39";
const $ = (id) => document.getElementById(id);
const SETS = ["I Cast Aside My Humanness", "The Greatest High Known to Man!", "Stone Ocean", "Do Something", "The Final Hamon", "I Decline", "The Hymn of Bravery", "The Taste of a Lie", "Gang-Star"];
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const R12 = ["Crit Rate", "Melee DMG", "Skill Strength", "Effect Hit", "Block Rate"];
const R34 = ["AoE DMG", "DMG Reduction Rate", "Crit Boost", "Ultimate Strength", "Accuracy Rate"];
const make = (two, four, mains, e1, p1, e2, p2) => ({ two, four,
  slots: mains.map((m, i) => (i < 2 ? [m, e1, p1.split("/")] : [m, e2, p2.split("/")])) });
const DATA = {
  "I Cast Aside My Humanness": {
    two: "Basic HP +5%",
    four: "Attack +5%. Skills and basic attacks reduce the target’s Defense by 6% for 6 s. Does not stack.",
    slots: [["Attack", "AoE DMG", R12], ["HP", "AoE DMG", R12], ["HP", "Melee DMG", R34], ["Defense", "Melee DMG", R34]]
  },
  "The Greatest High Known to Man!": make("Attack +5%", "Attack +5%. An Ultimate that deals damage has a 50% chance to penetrate 20% of the target’s Defense.", ["Attack", "HP", "Defense", "Attack"], "Crit Rate", "Melee DMG/Crit Boost/Effect Hit/Ultimate Strength/Block Rate", "Melee DMG", "Skill Strength/Attack Speed/Single-Target DMG/Basic Attack Strength/Accuracy Rate"),
  "Stone Ocean": make("Attack +5%", "Attack +5%. Basic attacks deal 4% more damage per tile of distance to the target, up to 20%.", ["Attack", "HP", "Defense", "Attack"], "Basic Attack Strength", "Ranged DMG/Single-Target DMG/Crit Rate/Skill Strength/Block Rate", "Ranged DMG", "Basic Attack Strength/Attack Speed/Crit Boost/Ultimate Strength/Accuracy Rate"),
  "Do Something": make("Attack +5%", "Attack +5%. Basic attacks have a 30% chance to make the next skill deal 20% more damage. Does not stack.", ["Attack", "HP", "Defense", "Attack"], "Ultimate Strength", "Ranged DMG/Crit Rate/AoE DMG/Skill Strength/Block Rate", "Ranged DMG", "Ultimate Strength/Attack Speed/Crit Boost/Basic Attack Strength/Accuracy Rate"),
  "The Final Hamon": make("HP +5%", "HP +5%. A healing skill restores 20% more HP if the target is below 50% HP.", ["Attack", "HP", "HP", "Defense"], "Ultimate Strength", "Healing Bonus/Crit Rate/Block Rate/Basic Attack Strength/Healing Received Bonus", "Healing Bonus", "Ultimate Strength/Crit RES/Effect RES/Effect Hit/Skill Strength"),
  "I Decline": make("Defense +5%", "Defense +5%. Using a skill below 50% HP grants 2 stacks of Defense Up.", ["Attack", "HP", "Defense", "Defense"], "Block Rate", "DMG Reduction Rate/Ultimate Strength/Basic Attack Strength/Crit Rate/Block Strength", "DMG Reduction Rate", "Block Rate/Crit RES/Effect RES/Effect Hit/Skill Strength"),
  "The Hymn of Bravery": make("HP +5%", "HP +5%. Applying a buff to an ally has a 20% chance to give 1 stack of it to allies within 1 tile.", ["Attack", "HP", "HP", "Defense"], "Block Rate", "Shielded Bonus/Healing Bonus/Ultimate Strength/Crit Rate/Healing Received Bonus", "Shielded Bonus", "Block Rate/Crit RES/Effect RES/Effect Hit/Skill Strength"),
  "The Taste of a Lie": make("Attack +5%", "Attack +5%. Applying a debuff to an enemy has a 20% chance to apply one more stack.", ["Attack", "HP", "Defense", "Attack"], "DMG Boost Rate", "Debuff Proficiency/Ultimate Strength/Basic Attack Strength/Crit Rate/Block Rate", "Debuff Proficiency", "DMG Boost Rate/Debuff Proficiency/Effect Hit/Skill Strength/Accuracy Rate"),
  "Gang-Star": make("HP +5%", "Attack +5%. At the start of each PvP battle: Attack and Defense +20% for 10 s.", ["Attack", "HP", "HP", "Defense"], "Resilience", "PvP DMG Reduction/Effect Hit/Crit Rate/Ultimate Strength/Basic Attack Strength", "PvP DMG Reduction", "Resilience/Effect RES/Crit Boost/Skill Strength/Accuracy Rate")
};
const BASE = { Attack: 2682, HP: 40230, Defense: 1341 }; // Lv. 0

// seq[i] = attribute (0-3) that got the i-th upgrade, so dragging the level replays the progression
let filter = null; // stat of the 2-piece bonus
const st = { set: null, slot: 0, level: 0, second: "HP", extra: null, seq: [null, null, null, null, null] };
const fmt = (stat, v) => (stat === "HP" ? `${(v / 1000).toFixed(1)}k` : Math.round(v).toLocaleString("en-US"));
const pill = (key, value, sel) => `<button type="button" class="finder-pick${value === sel ? " active" : ""}" data-${key}="${value}">${value}</button>`;
const earned = () => Math.floor(st.level / 4);

const KEY = "scene_build";
let build = [null, null, null, null];
try { build = JSON.parse(localStorage.getItem(KEY)) || build; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(build)); } catch {} };

// [name, value, is a base attribute] for one piece
function stats(p) {
  const [main, fixed] = DATA[p.set].slots[p.slot];
  const got = p.seq.slice(0, Math.floor(p.level / 4));
  const ups = (i) => got.filter((x) => x === i).length;
  const base = (name, i) => [name, BASE[name] * (1 + 0.05 * (p.level - got.length) + 0.2 * ups(i)), true];
  return [base(main, 0), base(p.second, 1), [fixed, 5 + ups(2), false], [p.extra, 5 + ups(3), false]];
}

let snapshot = null;
provide("scenes", () => snapshot);

function renderBuild() {
  const pieces = build.filter((p) => p && DATA[p.set]);
  const sum = new Map();
  pieces.flatMap(stats).forEach(([n, v, isBase]) => sum.set(n, [(sum.get(n)?.[0] || 0) + v, isBase]));
  const list = (flag) => [...sum].filter(([, [, b]]) => b === flag)
    .map(([n, [v]]) => `<div class="scene-row two"><span>${n}</span><strong>${flag ? fmt(n, v) : `+${v}%`}</strong></div>`).join("");
  const count = {};
  pieces.forEach((p) => (count[p.set] = (count[p.set] || 0) + 1));
  const bonus = Object.entries(count).filter(([, c]) => c >= 2).map(([n, c]) =>
    `<p><span class="pill">${n} · 2</span> ${DATA[n].two}</p>${c === 4 ? `<p><span class="pill">${n} · 4</span> ${DATA[n].four}</p>` : ""}`).join("");
  const flat = ["Attack", "Defense", "HP"].map((n) => sum.get(n)?.[0] || 0);
  const lines = [...Object.entries(count).filter(([, c]) => c >= 2).flatMap(([n, c]) => [`<b>${n} (2):</b> ${DATA[n].two}`, ...(c === 4 ? [`<b>(4):</b> ${DATA[n].four}`] : [])]),
    ...[...sum].filter(([, [, isBase]]) => !isBase).map(([n, [v]]) => `${n} +${v}%`)];
  snapshot = pieces.length ? { flat, icons: pieces.map((p) => `assets/scenes/${slug(p.set)}.jpg`), bonuses: lines } : null;
  $("scene-build").innerHTML = `${pieces.length ? sendBar("scenes", "scenes") : ""}<h2>Your build (${pieces.length}/4)</h2>
    <div class="scene-choice">${build.map((p, i) => p && DATA[p.set]
      ? `<button type="button" class="scene-tile" data-load="${i}" title="Slot ${i + 1}: ${p.set}, Lv. ${p.level} (click to edit)"><img src="assets/scenes/${slug(p.set)}.jpg" alt=""><b>${["I", "II", "III", "IV"][i]} · Lv. ${p.level}</b></button>`
      : `<span class="scene-empty">${["I", "II", "III", "IV"][i]}</span>`).join("")}
      ${pieces.length ? `<button type="button" class="finder-pick" data-clear="1">Clear</button>` : ""}</div>
    ${pieces.length ? `${bonus}<div class="scene-cols"><div><h3>Base attributes</h3>${list(true)}</div><div><h3>Extra attributes</h3>${list(false)}</div></div>` : `<p class="card-note">Set up a piece and press “Add to build”. Mixing sets works too.</p>`}`;
}

// only the values are redrawn, so the slider survives while it is being dragged
function update() {
  const [main, fixed, random] = DATA[st.set].slots[st.slot];
  const got = st.seq.slice(0, earned());
  const free = got.filter((x) => x === null).length;
  const row = (name, i) => {
    const u = got.filter((x) => x === i).length;
    const value = i < 2 ? fmt(name, BASE[name] * (1 + 0.05 * (st.level - earned()) + 0.2 * u)) : `+${5 + u}%`;
    return `<div class="scene-row"><span>${name}</span><strong>${value}</strong><span class="scene-step">
      <button type="button" class="finder-pick" data-up="${i}" data-d="-1" ${u ? "" : "disabled"}>−</button><b>${u}</b>
      <button type="button" class="finder-pick" data-up="${i}" data-d="1" ${free ? "" : "disabled"}>+</button></span></div>`;
  };
  $("scene-level").textContent = st.level;
  $("scene-values").innerHTML = `<h3>Base attributes</h3>${row(main, 0)}${row(st.second, 1)}<h3>Extra attributes</h3>${row(fixed, 2)}${row(st.extra, 3)}
    <p class="card-note">${earned() ? `${free} of ${earned()} upgrades left to place.` : "First upgrade at Lv. 4."}</p>`;
}

function render() {
  const set = DATA[st.set];
  $("scene-sets").className = set ? "compact" : "";
  $("scene-sets").innerHTML = SETS.map((n) => `<button type="button" class="scene-tile${n === st.set ? " active" : ""}" data-set="${n}" title="${n}${DATA[n] ? "" : " (coming soon)"}" ${DATA[n] ? "" : "disabled"}>
    <img src="assets/scenes/${slug(n)}.jpg" alt="${n}"><span>${n}</span></button>`).join("");
  $("scene-sets").hidden = !set;
  if (!set) return ($("scene-detail").innerHTML = `<div class="scene-choice"><small>2-piece bonus</small>${["Attack", "HP", "Defense"].map((k) => `<button type="button" class="finder-pick${filter === k ? " active" : ""}" data-filter="${k}">${k}</button>`).join("")}</div>
    <div class="set-list">${SETS.filter((n) => !filter || DATA[n].two.startsWith(filter)).map((n) => `<button type="button" class="set-row" data-set="${n}">
      <img src="assets/scenes/${slug(n)}.jpg" alt=""><span><b>${n}</b><span><i class="pill">2</i> ${DATA[n].two}</span><span><i class="pill">4</i> ${DATA[n].four}</span></span></button>`).join("")}</div>`);
  const [, , random] = set.slots[st.slot];
  if (!random.includes(st.extra)) st.extra = random[0];
  $("scene-detail").innerHTML = `<div class="scene-cols">
    <div>
      <div class="card"><h2>${st.set}</h2>
        <p><span class="pill">2 pieces</span> ${set.two}</p><p><span class="pill">4 pieces</span> ${set.four}</p></div>
      <div class="card"><h2>How leveling works</h2>
        <p><b>Normal level</b><br>Only the two <b>base attributes</b> grow, each by 5% of its Lv. 0 value. Extra attributes do not change.</p>
        <p><b>Lv. 4, 8, 12, 16, 20</b><br>No normal growth. One of the four attributes is upgraded at random:<br>base attribute: +20% of its Lv. 0 value<br>extra attribute: +1 percentage point</p></div>
    </div>
    <div class="card">
      <div class="finder-row">${["I", "II", "III", "IV"].map((r, i) => `<button type="button" class="finder-pick${i === st.slot ? " active" : ""}" data-slot="${i}">Slot ${r}</button>`).join("")}</div>
      <div class="scene-choice"><small>2nd base</small>${Object.keys(BASE).map((k) => pill("second", k, st.second)).join("")}</div>
      <div class="scene-choice"><small>2nd extra</small>${random.map((k) => pill("extra", k, st.extra)).join("")}</div>
      <label class="scene-level">Level <b id="scene-level"></b><input type="range" min="0" max="20" value="${st.level}" data-level></label>
      <div class="scene-choice"><button type="button" class="finder-pick" data-roll="1">🎲 Random upgrades</button><button type="button" class="finder-pick" data-roll="0">Reset</button></div>
      <div id="scene-values"></div>
      <button type="button" class="finder-pick scene-add" data-equip="1">Add to build (Slot ${["I", "II", "III", "IV"][st.slot]})</button>
    </div></div>
    <div class="card" id="scene-build"></div>`;
  update();
  renderBuild();
}

export function renderScenes() {
  const root = $("tab-scenes");
  history.replaceState({ set: st.set }, "");
  window.addEventListener("popstate", (e) => {
    if (location.hash !== "#scenes") return;
    st.set = e.state?.set || null;
    render();
  });
  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-set], [data-slot], [data-up], [data-second], [data-extra], [data-filter], [data-roll], [data-equip], [data-load], [data-clear]");
    if (!el) return;
    const d = el.dataset;
    if (d.up !== undefined) {
      const i = Number(d.up);
      const at = d.d === "1" ? st.seq.indexOf(null) : st.seq.slice(0, earned()).lastIndexOf(i);
      if (at >= 0) st.seq[at] = d.d === "1" ? i : null;
      return update();
    }
    if (d.roll !== undefined) {
      st.seq = st.seq.map(() => (d.roll === "1" ? Math.floor(Math.random() * 4) : null));
      return update();
    }
    if (d.equip) {
      build[st.slot] = { set: st.set, slot: st.slot, level: st.level, second: st.second, extra: st.extra, seq: [...st.seq] };
      save();
      return renderBuild();
    }
    if (d.clear) { build = [null, null, null, null]; save(); return renderBuild(); }
    if (d.filter) filter = filter === d.filter ? null : d.filter;
    else if (d.load !== undefined) Object.assign(st, structuredClone(build[d.load]));
    else if (d.set) {
      st.set = d.set === st.set ? null : d.set;
      history.pushState({ set: st.set }, "", "#scenes");
    } 
    else if (d.slot) { st.slot = Number(d.slot); st.seq = st.seq.map(() => null); }
    else if (d.second) st.second = d.second;
    else if (d.extra) st.extra = d.extra;
    render();
  });
  root.addEventListener("input", (e) => {
    if (!("level" in e.target.dataset)) return;
    st.level = Number(e.target.value);
    update();
  });
  render();
}
