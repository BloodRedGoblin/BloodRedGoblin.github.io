import { EVENT_DATA } from "../data.js?v=35";
import { STAGE_CONFIG } from "../config.js?v=35";
import { fmtNum, fmtShort } from "../core/format.js?v=35";

const MEDAL_ICONS = [
  { rank: 1, icon: "👑", cls: "medal-gold", label: "1. Platz" },
  { rank: 2, icon: "🥈", cls: "medal-silver", label: "2. Platz" },
  { rank: 3, icon: "🥉", cls: "medal-bronze", label: "3. Platz" }
];

const lbSortState = { key: "sum", dir: -1 };
const runSortState = { key: "m", dir: -1 };
let tablesBound = false;

function computeTop3Map(rows, getter) {
  const sorted = [...rows]
    .map((r) => ({ p: r.p, val: getter(r) }))
    .sort((a, b) => b.val - a.val);

  const uniqueVals = [...new Set(sorted.filter((x) => x.val > 0).map((x) => x.val))].slice(0, 3);
  const rankMap = new Map();
  sorted.forEach((x) => {
    const idx = uniqueVals.indexOf(x.val);
    if (idx !== -1) rankMap.set(x.p, MEDAL_ICONS[idx]);
  });
  return rankMap;
}

function renderValueWithBadge(formattedVal, badge, metricName) {
  if (!badge) return formattedVal;
  return `<span class="lb-val-wrap">${formattedVal} <span class="lb-medal ${badge.cls}" title="${badge.label} (${metricName})">${badge.icon}</span></span>`;
}

function getTheadForTable(bodyId, selectorHint) {
  const body = document.getElementById(bodyId);
  const table = body?.closest("table");
  return table?.querySelector("thead") || document.querySelector(selectorHint);
}

function ensureHeaderSortAttributes(thead, mapping) {
  if (!thead) return;
  const ths = [...thead.querySelectorAll("th")];
  ths.forEach((th, idx) => {
    const cfg = mapping[idx];
    if (!cfg) return;
    if (!th.dataset.sortKey) th.dataset.sortKey = cfg.key;
    if (!th.dataset.sortType) th.dataset.sortType = cfg.type || "num";
    th.classList.add("sortable");
    th.style.cursor = "pointer";
  });
}

function updateSortIndicators(thead, activeKey, activeDir) {
  if (!thead) return;
  thead.querySelectorAll("th[data-sort-key]").forEach((th) => {
    const isActive = th.dataset.sortKey === activeKey;
    th.classList.toggle("is-sorted", isActive);
    th.setAttribute("aria-sort", isActive ? (activeDir === 1 ? "ascending" : "descending") : "none");
    const baseLabel = th.dataset.baseLabel || th.textContent.replace(/[\s↑↓]+$/g, "").trim();
    th.dataset.baseLabel = baseLabel;
    th.textContent = isActive ? `${baseLabel} ${activeDir === 1 ? "↑" : "↓"}` : baseLabel;
  });
}

function bindTableSortOnce() {
  if (tablesBound) return;
  tablesBound = true;

  const lbThead = getTheadForTable("leaderboard-body", "#leaderboard-thead");
  if (lbThead) {
    ensureHeaderSortAttributes(lbThead, [
      { key: "rank", type: "num" },
      { key: "p", type: "str" },
      { key: "runs", type: "num" },
      { key: "sum", type: "num" },
      { key: "avg", type: "num" },
      { key: "max", type: "num" },
      { key: "kills", type: "num" }
    ]);
    lbThead.addEventListener("click", (e) => {
      const th = e.target.closest("th[data-sort-key]");
      if (!th) return;
      const key = th.dataset.sortKey;
      if (key === "rank") {
        lbSortState.key = "sum";
        lbSortState.dir = -1;
      } else if (lbSortState.key === key) {
        lbSortState.dir *= -1;
      } else {
        lbSortState.key = key;
        lbSortState.dir = key === "p" ? 1 : -1;
      }
      renderLeaderboard();
    });
  }

  const runThead = getTheadForTable("runs-body", "#runs-thead");
  if (runThead) {
    ensureHeaderSortAttributes(runThead, [
      { key: "d", type: "num" },
      { key: "r", type: "num" },
      { key: "boss", type: "str" },
      { key: "p", type: "str" },
      { key: "m", type: "num" },
      { key: "k", type: "num" },
      { key: "lineup", type: "str" }
    ]);
    runThead.addEventListener("click", (e) => {
      const th = e.target.closest("th[data-sort-key]");
      if (!th) return;
      const key = th.dataset.sortKey;
      if (runSortState.key === key) {
        runSortState.dir *= -1;
      } else {
        runSortState.key = key;
        runSortState.dir = ["boss", "p", "lineup"].includes(key) ? 1 : -1;
      }
      renderRuns();
    });
  }
}

export function renderLeaderboard() {
  bindTableSortOnce();

  const q = document.getElementById("player-search").value.trim().toLowerCase();
  const bVal = document.getElementById("lb-boss-filter").value;
  const dVal = document.getElementById("lb-day-filter").value;

  const kVal = document.getElementById("lb-kill-filter").value;

  const map = {};
  EVENT_DATA
    .filter((r) => (bVal === "all" || r.b === bVal) && (dVal === "all" || r.d === Number(dVal)) && (kVal === "all" || r.k === Number(kVal)))
    .forEach((r) => {
      map[r.p] ??= { p: r.p, runs: 0, sum: 0, max: 0, kills: 0 };
      map[r.p].runs += 1;
      map[r.p].sum += r.m;
      map[r.p].max = Math.max(map[r.p].max, r.m);
      map[r.p].kills += r.k;
    });

  const players = Object.values(map).map((p) => ({
    ...p,
    avg: p.runs > 0 ? p.sum / p.runs : 0
  }));

  const totalBadges = computeTop3Map(players, (p) => p.sum);
  const avgBadges = computeTop3Map(players, (p) => p.avg);
  const bestBadges = computeTop3Map(players, (p) => p.max);
  const killBadges = computeTop3Map(players, (p) => p.kills);

  const { key, dir } = lbSortState;
  players.sort((a, b) => {
    if (key === "p") return a.p.localeCompare(b.p, "de", { sensitivity: "base" }) * dir;
    const diff = (a[key] ?? 0) - (b[key] ?? 0);
    if (diff !== 0) return diff * dir;
    return a.p.localeCompare(b.p, "de", { sensitivity: "base" });
  });

  const lbThead = getTheadForTable("leaderboard-body", "#leaderboard-thead");
  updateSortIndicators(lbThead, key, dir);

  // search only hides rows, so ranks and medals stay the same
  document.getElementById("leaderboard-body").innerHTML = players
    .map((p, i) => ({ ...p, rank: i + 1 }))
    .filter((p) => !q || p.p.toLowerCase().includes(q))
    .map((p) => `
      <tr>
        <td>${p.rank}</td>
        <td><strong>${p.p}</strong></td>
        <td class="num">${p.runs}</td>
        <td class="num">${renderValueWithBadge(fmtShort(p.sum), totalBadges.get(p.p), "Total DMG")}</td>
        <td class="num">${renderValueWithBadge(fmtShort(p.avg), avgBadges.get(p.p), "Avg DMG / Run")}</td>
        <td class="num">${renderValueWithBadge(fmtShort(p.max), bestBadges.get(p.p), "Best Hit")}</td>
        <td class="num">${renderValueWithBadge(p.kills, killBadges.get(p.p), "Kills")}</td>
      </tr>
    `)
    .join("");
}

export function renderRuns() {
  bindTableSortOnce();

  const bVal = document.getElementById("run-boss-filter").value;
  const dVal = document.getElementById("run-day-filter").value;
  const kVal = document.getElementById("run-kill-filter").value;
  const q = document.getElementById("run-search").value.trim().toLowerCase();

  const rows = EVENT_DATA
    .filter((r) => (bVal === "all" || r.b === bVal) && (dVal === "all" || r.d === Number(dVal)) && (kVal === "all" || r.k === Number(kVal)) && (!q || r.p.toLowerCase().includes(q) || r.c.some((ch) => ch.toLowerCase().includes(q))))
    .map((r) => ({
      ...r,
      bossLabel: STAGE_CONFIG[r.b]?.displayName || r.b,
      lineupText: r.c.join(", ")
    }));

  const { key, dir } = runSortState;
  rows.sort((a, b) => {
    if (key === "boss") return a.bossLabel.localeCompare(b.bossLabel, "de", { sensitivity: "base" }) * dir;
    if (key === "p") return a.p.localeCompare(b.p, "de", { sensitivity: "base" }) * dir;
    if (key === "lineup") return a.lineupText.localeCompare(b.lineupText, "de", { sensitivity: "base" }) * dir;
    const diff = (a[key] ?? 0) - (b[key] ?? 0);
    if (diff !== 0) return diff * dir;
    return b.m - a.m;
  });

  const runThead = getTheadForTable("runs-body", "#runs-thead");
  updateSortIndicators(runThead, key, dir);

  document.getElementById("run-count-note").textContent = `Showing ${Math.min(rows.length, 200)} of ${rows.length} runs`;
  document.getElementById("runs-body").innerHTML = rows.slice(0, 200).map((r) => `
    <tr>
      <td>Day ${r.d}</td><td>R${r.r}</td><td>${r.bossLabel}</td><td><strong>${r.p}</strong></td>
      <td class="num">${fmtNum(r.m)}</td>
      <td>${r.k ? '<span class="pill pill-green">Kill</span>' : '<span class="pill pill-muted">No</span>'}</td>
      <td class="card-note">${r.lineupText}</td>
    </tr>
  `).join("");
}
