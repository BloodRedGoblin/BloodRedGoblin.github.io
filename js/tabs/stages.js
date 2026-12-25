import { EVENT_DATA } from "../data.js?v=25";
import { STAGE_CONFIG } from "../config.js?v=25";
import { fmtShort } from "../core/format.js?v=25";

let currentStageIdx = 0;
let stageEntries = [];

function openStageModal(idx, expandKit = false) {
  const cfg = stageEntries[idx]?.[1];
  if (!cfg) return;
  currentStageIdx = idx;
  const modal = document.getElementById("stage-modal");
  document.getElementById("stage-modal-img").src = cfg.image;
  document.getElementById("stage-modal-img").alt = `${cfg.displayName} stage screenshot`;
  document.getElementById("stage-modal-title").textContent = cfg.displayName;
  document.getElementById("stage-modal-badges").innerHTML = [
    `<span class="pill">${cfg.adds} adds</span>`,
    cfg.weather ? `<span class="pill pill-weather">Weather: ${cfg.weather}</span>` : ""
  ].join("");
  document.getElementById("stage-modal-effect").textContent = cfg.stageEffect || "";
  const wEl = document.getElementById("stage-modal-weather-effect");
  wEl.textContent = cfg.weather ? `Weather effect: ${cfg.weatherEffect || "not documented yet"}` : "";
  wEl.style.display = cfg.weather ? "" : "none";
  const statsEl = document.getElementById("stage-modal-stats");
  statsEl.innerHTML = cfg.baseStats
    ? `<span>Boss stats (no adds):</span> <span><strong>${cfg.baseStats.atk}</strong> ATK</span> <span><strong>${cfg.baseStats.def}</strong> DEF</span> <span><strong>${cfg.baseStats.hp}</strong> HP</span>`
    : "";
  statsEl.style.display = cfg.baseStats ? "" : "none";
  const kitWrap = document.getElementById("stage-modal-kit-wrap");
  if (cfg.kit?.length) {
    document.getElementById("stage-modal-kit").innerHTML = cfg.kit
      .map((item) => `<div class="boss-kit-row"><span class="boss-kit-type">${item.type}</span><span>${item.text}</span></div>`)
      .join("");
    const noteEl = document.getElementById("stage-modal-kit-note");
    noteEl.textContent = cfg.kitNote || "";
    noteEl.style.display = cfg.kitNote ? "" : "none";
    kitWrap.open = !!expandKit;
    kitWrap.style.display = "";
  } else {
    kitWrap.style.display = "none";
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeStageModal() {
  const modal = document.getElementById("stage-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

export function showBossInfo(key) {
  const box = document.getElementById("finder-boss-info");
  const cfg = STAGE_CONFIG[key];
  box.hidden = !cfg;
  if (!cfg) return;
  const runs = EVENT_DATA.filter((r) => r.b === key);
  const idx = stageEntries.findIndex(([k]) => k === key);
  const s = cfg.baseStats;
  const body = document.getElementById("finder-boss-body");
  body.innerHTML = `
    <div class="finder-boss">
      <button type="button" class="finder-zoom" title="Click to enlarge"><img src="${cfg.image}" alt="${cfg.displayName}"><span>🔍 Enlarge</span></button>
      <div>
        <div class="stage-badges"><span class="pill">${cfg.adds} adds</span>${cfg.weather ? `<span class="pill pill-weather">${cfg.weather}</span>` : ""}</div>
        <p>${cfg.stageEffect}</p>
        <p class="card-note">${s.atk} ATK · ${s.def} DEF · ${s.hp} HP (no adds)</p>
        <p class="card-note">${runs.length} runs · ${runs.filter((r) => r.k).length} kills · Ø ${fmtShort(runs.reduce((a, r) => a + r.m, 0) / runs.length)} · best ${fmtShort(Math.max(...runs.map((r) => r.m)))}</p>
      </div>
    </div>
    <details class="boss-kit-details"><summary>Boss Kit</summary><div class="boss-kit-list">${cfg.kit.map((i) => `<div class="boss-kit-row"><span class="boss-kit-type">${i.type}</span><span>${i.text}</span></div>`).join("")}</div><p class="card-note">${cfg.kitNote || ""}</p></details>`;
  body.querySelector(".finder-zoom").addEventListener("click", () => openStageModal(idx, false));
}

export function renderStages() {
  stageEntries = Object.entries(STAGE_CONFIG);
  const backdrop = document.getElementById("stage-modal-backdrop");
  if (!backdrop.dataset.bound) {
    backdrop.dataset.bound = "1";
    const step = (dir) => openStageModal((currentStageIdx + dir + stageEntries.length) % stageEntries.length, document.getElementById("stage-modal-kit-wrap").open);
    backdrop.addEventListener("click", closeStageModal);
    document.getElementById("stage-modal-close").addEventListener("click", closeStageModal);
    document.getElementById("stage-modal-prev").addEventListener("click", () => step(-1));
    document.getElementById("stage-modal-next").addEventListener("click", () => step(1));
    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("stage-modal").classList.contains("open")) return;
      if (e.key === "Escape") closeStageModal();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }
}
