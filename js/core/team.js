// Team loadout: builders send a snapshot (a copy) into one of five slots.
const KEY = "team_loadout";
export let team = [{}, {}, {}, {}, {}];
try { team = JSON.parse(localStorage.getItem(KEY)) || team; } catch {}
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(team)); } catch {} };

const providers = {};
export const provide = (kind, fn) => (providers[kind] = fn);
export const sendBar = (kind, what) => `<div class="scene-choice send-bar"><small>Send ${what} to team slot</small>${[0, 1, 2, 3, 4].map((i) =>
  `<button type="button" class="finder-pick" data-send="${kind}" data-to="${i}">${i + 1}</button>`).join("")}</div>`;

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-send]");
  const data = el && providers[el.dataset.send]?.();
  if (!data) return;
  if (el.dataset.send === "finder") data.forEach((char, i) => char && (team[i].char = char));
  else team[el.dataset.to][el.dataset.send] = data;
  save();
  el.textContent = "✓";
});
