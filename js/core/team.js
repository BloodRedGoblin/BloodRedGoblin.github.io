// Three teams of five (a Blazing Onslaught day). Builders send copies into the active team.
const KEY = "team_loadouts";
const empty = () => [{}, {}, {}, {}, {}];
export const state = { teams: [empty(), empty(), empty()], active: 0, unique: true };
try {
  const old = JSON.parse(localStorage.getItem("team_loadout")); // single team from the first version
  if (old) state.teams[0] = old;
  Object.assign(state, JSON.parse(localStorage.getItem(KEY)));
} catch {}
export const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  refresh();
};

const face = (c) => `<img src="assets/faces/${c.toLowerCase().replace(/[^a-z0-9]/g, "")}.jpg" alt="${c}">`;
// what sits in slot i of the active team; the dot warns that sending replaces something
function slotInner(kind, i) {
  const m = state.teams[state.active][i];
  return `${m.char ? face(m.char) : `<i>${i + 1}</i>`}${m[kind] ? "<em></em>" : ""}`;
}
function slotTitle(kind, i) {
  const m = state.teams[state.active][i];
  const gear = ["scenes", "badges"].filter((k) => m[k]).join(" + ");
  return `Team ${state.active + 1}, slot ${i + 1}: ${m.char || "no character"}${gear ? `, has ${gear}` : ""}${m[kind] ? " (will be replaced)" : ""}`;
}
export function refresh() {
  document.querySelectorAll("[data-send][data-to]").forEach((b) => {
    b.innerHTML = slotInner(b.dataset.send, Number(b.dataset.to));
    b.title = slotTitle(b.dataset.send, Number(b.dataset.to));
  });
  const box = document.getElementById("finder-team-preview");
  if (!box) return;
  const team = state.teams[state.active];
  box.innerHTML = `<span class="slot-preview">${team.map((m, i) => `<span title="${slotTitle("char", i)}">${slotInner("none", i)}</span>`).join("")}</span>
    <button type="button" class="finder-pick" data-load-team ${team.some((m) => m.char) ? "" : "disabled"}>Load Team ${state.active + 1} into finder</button>`;
}

// number of the OTHER team that already uses this character, or 0 (also 0 when the rule is off)
export const usedIn = (char, team = state.active) =>
  state.unique ? state.teams.findIndex((t, i) => i !== team && t.some((m) => m.char === char)) + 1 : 0;

document.addEventListener("change", (e) => {
  if (!e.target.matches("[data-unique]")) return;
  state.unique = e.target.checked;
  save();
  document.querySelectorAll("[data-unique]").forEach((b) => (b.checked = state.unique));
  document.dispatchEvent(new Event("teamchange"));
});

export const reset = () => { state.teams = [empty(), empty(), empty()]; state.active = 0; save(); };

const providers = {};
export const provide = (kind, fn) => (providers[kind] = fn);
const teamButtons = () => [0, 1, 2].map((i) =>
  `<button type="button" class="finder-pick${i === state.active ? " active" : ""}" data-team-pick="${i}">Team ${i + 1}</button>`).join("");
export const sendBar = (kind, what) => `<div class="scene-choice send-bar"><small>Send ${what} to</small><span class="team-pick">${teamButtons()}</span><small>slot</small>${[0, 1, 2, 3, 4].map((i) =>
  `<button type="button" class="finder-pick slot-btn" data-send="${kind}" data-to="${i}" title="${slotTitle(kind, i)}">${slotInner(kind, i)}</button>`).join("")}</div>`;

document.addEventListener("click", (e) => {
  const pick = e.target.closest("[data-team-pick]");
  if (pick) {
    state.active = Number(pick.dataset.teamPick);
    save();
    document.querySelectorAll("[data-team-pick]").forEach((b) => b.classList.toggle("active", Number(b.dataset.teamPick) === state.active));
    refresh();
    document.dispatchEvent(new Event("teamchange"));
    return;
  }
  const el = e.target.closest("[data-send]");
  const data = el && providers[el.dataset.send]?.();
  if (!data) return;
  const team = state.teams[state.active];
  const chars = el.dataset.send === "finder" ? data : el.dataset.send === "char" ? [data] : [];
  const taken = chars.find((c) => c && usedIn(c));
  if (taken) return alert(`${taken} is already in Team ${usedIn(taken)}. Switch off "Each character only once" on the Loadout page to allow this.`);
  if (el.dataset.send === "finder") data.forEach((char, i) => char && (team[i].char = char));
  else team[el.dataset.to][el.dataset.send] = data;
  save();
  if (el.dataset.to === undefined) {
    el.textContent = "✓";
    setTimeout(() => (el.textContent = "Send team to Loadout"), 1200);
  } else {
    el.classList.add("sent");
    setTimeout(() => el.classList.remove("sent"), 1200);
  }
  document.dispatchEvent(new Event("teamchange"));
});
