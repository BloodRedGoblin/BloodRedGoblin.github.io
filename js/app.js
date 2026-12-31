import { EVENT_DATA } from "./data.js?v=50";
import { EVENT_META, STAGE_CONFIG } from "./config.js?v=50";
import { renderOverview } from "./tabs/overview.js?v=50";
import { renderStages } from "./tabs/stages.js?v=50";
import { renderMeta } from "./tabs/meta.js?v=50";
import { renderLeaderboard, renderRuns } from "./tabs/tables.js?v=50";

import { renderFinder } from "./tabs/finder.js?v=50";

import { renderCharacters } from "./tabs/characters.js?v=50";

import { renderScenes } from "./tabs/scenes.js?v=50";

import { renderBadges } from "./tabs/badges.js?v=50";

import { renderLoadout } from "./tabs/loadout.js?v=50";

import { state } from "./core/team.js?v=50";

// Init static metadata
document.getElementById("page-title").textContent = EVENT_META.title;
// participation
const { guildSize, days: eventDays, triesPerDay } = EVENT_META;
const maxRuns = guildSize * triesPerDay * eventDays;
const players = new Set(EVENT_DATA.map((r) => r.p)).size;
const lastRound = Math.max(...EVENT_DATA.map((r) => r.r));
document.getElementById("page-subtitle").textContent =
  `${lastRound} Rounds · ${EVENT_DATA.length}/${maxRuns} Runs (${Math.round((EVENT_DATA.length / maxRuns) * 100)}%) · ${players}/${guildSize} Players`;
document.getElementById("hp-disclaimer").textContent = EVENT_META.hpDisclaimer;
document.getElementById("reset-note").textContent = EVENT_META.resetNote;
const tzBadge = document.getElementById("tz-badge");
if (tzBadge) tzBadge.textContent = EVENT_META.timezoneLabel || "CET (UTC+1)";

// Populate shared filter dropdowns
const days = [...new Set(EVENT_DATA.map((d) => d.d))].sort((a, b) => a - b);
const bosses = [...new Set(EVENT_DATA.map((d) => d.b))].sort();

["meta-boss-filter", "lb-boss-filter", "run-boss-filter"].forEach((id) => {
  const el = document.getElementById(id);
  bosses.forEach((b) => el.add(new Option(STAGE_CONFIG[b]?.displayName || b, b)));
});
["lb-day-filter", "run-day-filter"].forEach((id) => {
  const el = document.getElementById(id);
  days.forEach((d) => el.add(new Option(`Day ${d}`, d)));
});

// Navigation: every tab change is a history entry, so Back returns to the previous tab
const tabs = [...document.querySelectorAll(".tab-btn[data-tab]")];
const showTab = (name) => {
  tabs.forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${name}`));
};
const activeTab = () => tabs.find((b) => b.classList.contains("active"))?.dataset.tab;
tabs.forEach((btn) => btn.addEventListener("click", (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (btn.dataset.tab === activeTab()) return;
  showTab(btn.dataset.tab);
  history.pushState(null, "", `#${btn.dataset.tab}`);
}));
const fromHash = () => (tabs.some((b) => `#${b.dataset.tab}` === location.hash) ? location.hash.slice(1) : "overview");
window.addEventListener("popstate", () => showTab(fromHash()));
if (location.hash) showTab(fromHash()); // reload keeps the tab

// Table filters
["player-search", "lb-boss-filter", "lb-day-filter", "lb-kill-filter"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderLeaderboard)
);
document.getElementById("lb-reset").addEventListener("click", () => {
  document.getElementById("player-search").value = "";
  document.getElementById("lb-boss-filter").value = "all";
  document.getElementById("lb-day-filter").value = "all";
  document.getElementById("lb-kill-filter").value = "all";
  renderLeaderboard();
});

["run-boss-filter", "run-day-filter", "run-kill-filter", "run-search"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderRuns)
);
document.getElementById("run-reset").addEventListener("click", () => {
  document.getElementById("run-boss-filter").value = "all";
  document.getElementById("run-day-filter").value = "all";
  document.getElementById("run-kill-filter").value = "all";
  document.getElementById("run-search").value = "";
  renderRuns();
});

// Initial render
renderOverview();
renderStages();
renderFinder();
renderCharacters();
renderScenes();
renderBadges();
renderLoadout();
document.querySelectorAll("[data-unique]").forEach((b) => (b.checked = state.unique));
document.querySelectorAll("#tab-finder [data-team-pick]").forEach((b) => b.classList.toggle("active", Number(b.dataset.teamPick) === state.active));
renderMeta();
renderLeaderboard();
renderRuns();
