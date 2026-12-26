import { EVENT_DATA } from "../data.js?v=35";
import { STAGE_CONFIG, CHARACTER_CONFIG } from "../config.js?v=35";
import { fmtShort, mountChart, getChart, baseScales } from "../core/format.js?v=35";
import { getAvatar, drawAvatarOnCanvas, buildAvatarImgHtml, attachAvatarFallbacks } from "../core/avatars.js?v=35";

import { adjustedScore, fmtPct } from "../core/score.js?v=35";

const AVATAR_PREF_KEY = "jojo_meta_show_avatars";

function readAvatarPref() {
  try {
    const v = localStorage.getItem(AVATAR_PREF_KEY);
    return v === null ? true : v === "true";
  } catch {
    return true;
  }
}

function writeAvatarPref(v) {
  try {
    localStorage.setItem(AVATAR_PREF_KEY, String(Boolean(v)));
  } catch {}
}

const metaState = {
  round: "r10",
  matrixMode: "characters",
  rosterView: "characters",
  hideLowSample: false,
  showAllTeams: false,
  showAvatars: readAvatarPref(),
  focus: null,
  sortKey: "avgDmg",
  sortDir: -1,
  teamSortKey: "avgDmg",
  teamSortDir: -1,
  duoSortKey: "count",
  duoSortDir: -1
};

const QUAD_COLORS = { core: "#22c55e", scaler: "#38bdf8", glue: "#f59e0b", situational: "#f87171" };
const QUAD_DEFS = [
  { key: "core", title: "Meta Core", color: "#4ade80", chipCls: "q-core", desc: "High Pick · High DMG" },
  { key: "scaler", title: "Niche Carry / Scaler", color: "#38bdf8", chipCls: "q-scaler", desc: "Low Pick · High DMG" },
  { key: "glue", title: "Staple Glue / Flex", color: "#fbbf24", chipCls: "q-glue", desc: "High Pick · Below Ø DMG" },
  { key: "situational", title: "Situational", color: "#f87171", chipCls: "q-situational", desc: "Low Pick · Below Ø DMG" }
];

let lastDataset = null;
let lastMatrixSig = "";

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function escapeHtml(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function medianOf(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function bossLabel(key) {
  return STAGE_CONFIG[key]?.displayName || key;
}

function computeTier(adj, count, minSamples) {
  if (count < minSamples || adj === null) return { tier: "–", rank: 99 };
  if (adj >= 0.15 && count >= minSamples * 2) return { tier: "S", rank: 1 };
  if (adj >= 0.07) return { tier: "A", rank: 2 };
  if (adj >= -0.03) return { tier: "B", rank: 3 };
  if (adj >= -0.12) return { tier: "C", rank: 4 };
  return { tier: "D", rank: 5 };
}

function createMatrixPlugin(xSplit, ySplit, isDuos) {
  return {
    id: "metaMatrixPlugin",
    beforeDatasetsDraw(chart) {
      const { ctx, chartArea, scales } = chart;
      if (!chartArea) return;
      const xPos = scales.x.getPixelForValue(xSplit);
      const yPos = scales.y.getPixelForValue(ySplit);
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1;
      if (xPos >= chartArea.left && xPos <= chartArea.right) {
        ctx.beginPath(); ctx.moveTo(xPos, chartArea.top); ctx.lineTo(xPos, chartArea.bottom); ctx.stroke();
      }
      if (yPos >= chartArea.top && yPos <= chartArea.bottom) {
        ctx.beginPath(); ctx.moveTo(chartArea.left, yPos); ctx.lineTo(chartArea.right, yPos); ctx.stroke();
      }
      ctx.restore();
    },
    afterDatasetsDraw(chart) {
      if (isDuos) return;
      const { ctx } = chart;
      const hasFocus = Boolean(metaState.focus);

      chart.data.datasets.forEach((ds, dsIdx) => {
        chart.getDatasetMeta(dsIdx).data.forEach((el, idx) => {
          const pt = ds.data[idx];
          if (!pt?.label) return;
          const r = Math.max(9, Math.min(18, (el.options?.radius || 11) - 1));
          const isFocused = pt.label === metaState.focus;
          const isDimmed = hasFocus && !isFocused;

          ctx.save();
          if (isDimmed) {
            ctx.globalAlpha = 0.25;
            ctx.filter = "grayscale(100%)";
          }

          if (metaState.showAvatars) {
            drawAvatarOnCanvas(ctx, pt.label, el.x, el.y, r, () => {
              if (chart && !chart.$context?.chart?._destroyed) {
                chart.draw();
              }
            });
          } else {
            ctx.beginPath();
            ctx.arc(el.x, el.y, r, 0, Math.PI * 2);
            ctx.fillStyle = isDimmed ? "#475569" : (ds.backgroundColor || "rgba(148, 163, 184, 0.3)");
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(el.x, el.y, r + 1, 0, Math.PI * 2);
          ctx.strokeStyle = isFocused ? "#f8fafc" : (isDimmed ? "#475569" : (ds.borderColor || "#fff"));
          ctx.lineWidth = isFocused ? 2.5 : 1.25;
          ctx.stroke();
          ctx.restore();
        });
      });
    }
  };
}

function setBtnActive(el, isActive) {
  if (!el) return;
  el.classList.toggle("active", isActive);
  el.classList.toggle("is-active", isActive);
  el.setAttribute("aria-pressed", String(isActive));
}

function syncToggleButtons() {
  setBtnActive(document.getElementById("meta-round-r10"), metaState.round === "r10");
  setBtnActive(document.getElementById("meta-round-all"), metaState.round === "all");

  const avatarBtn = document.getElementById("meta-avatar-toggle");
  if (avatarBtn) {
    avatarBtn.textContent = metaState.showAvatars ? "Avatars: On" : "Avatars: Off";
    setBtnActive(avatarBtn, metaState.showAvatars);
  }

  document.querySelectorAll("[data-matrix-mode]").forEach((btn) => {
    setBtnActive(btn, btn.dataset.matrixMode === metaState.matrixMode);
  });

  document.querySelectorAll("[data-roster-view]").forEach((btn) => {
    setBtnActive(btn, btn.dataset.rosterView === metaState.rosterView);
  });

  const hideLowEl = document.getElementById("meta-hide-low-sample");
  if (hideLowEl) hideLowEl.checked = metaState.hideLowSample;
}

function bindMetaEventsOnce() {
  if (document.body.dataset.metaBound) return;
  document.body.dataset.metaBound = "1";

  document.getElementById("meta-round-r10")?.addEventListener("click", () => {
    metaState.round = "r10";
    renderMeta();
  });
  document.getElementById("meta-round-all")?.addEventListener("click", () => {
    metaState.round = "all";
    renderMeta();
  });

  document.querySelectorAll("[data-matrix-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      metaState.matrixMode = btn.dataset.matrixMode;
      renderMeta();
    });
  });

  ["meta-boss-filter", "meta-min-runs"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", renderMeta);
  });

  document.getElementById("meta-search")?.addEventListener("input", () => {
    if (!lastDataset) return renderMeta();
    const query = (document.getElementById("meta-search")?.value || "").trim().toLowerCase();
    renderUnifiedRoster(lastDataset, query);
  });

  document.getElementById("meta-focus-reset")?.addEventListener("click", () => {
    metaState.focus = null;
    renderMeta();
  });

  document.getElementById("meta-avatar-toggle")?.addEventListener("click", () => {
    metaState.showAvatars = !metaState.showAvatars;
    writeAvatarPref(metaState.showAvatars);
    renderMeta();
  });

  document.querySelectorAll("[data-roster-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      metaState.rosterView = btn.dataset.rosterView;
      metaState.showAllTeams = false;
      syncToggleButtons();
      if (lastDataset) {
        const query = (document.getElementById("meta-search")?.value || "").trim().toLowerCase();
        renderUnifiedRoster(lastDataset, query);
      } else {
        renderMeta();
      }
    });
  });

  document.getElementById("meta-hide-low-sample")?.addEventListener("change", (e) => {
    metaState.hideLowSample = Boolean(e.target.checked);
    if (lastDataset) {
      const query = (document.getElementById("meta-search")?.value || "").trim().toLowerCase();
      renderUnifiedRoster(lastDataset, query);
    } else {
      renderMeta();
    }
  });

  document.getElementById("meta-roster-title")?.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear-focus]")) {
      metaState.focus = null;
      renderMeta();
    }
  });

  document.getElementById("meta-roster-thead")?.addEventListener("click", (e) => {
    const th = e.target.closest("th[data-sort]");
    if (!th) return;
    const key = th.dataset.sort;
    if (metaState.rosterView === "teams") {
      if (metaState.teamSortKey === key) metaState.teamSortDir *= -1;
      else {
        metaState.teamSortKey = key;
        metaState.teamSortDir = key === "label" ? 1 : -1;
      }
    } else if (metaState.rosterView === "duos") {
      if (metaState.duoSortKey === key) metaState.duoSortDir *= -1;
      else {
        metaState.duoSortKey = key;
        metaState.duoSortDir = key === "label" ? 1 : -1;
      }
    } else {
      if (metaState.sortKey === key) metaState.sortDir *= -1;
      else {
        metaState.sortKey = key;
        metaState.sortDir = ["name", "tierRank", "roleTag"].includes(key) ? 1 : -1;
      }
    }
    if (lastDataset) {
      const query = (document.getElementById("meta-search")?.value || "").trim().toLowerCase();
      renderUnifiedRoster(lastDataset, query);
    } else {
      renderMeta();
    }
  });

  document.getElementById("meta-roster-tbody")?.addEventListener("click", (e) => {
    const showAllBtn = e.target.closest("[data-toggle-all-teams]");
    if (showAllBtn) {
      metaState.showAllTeams = !metaState.showAllTeams;
      if (lastDataset) {
        const query = (document.getElementById("meta-search")?.value || "").trim().toLowerCase();
        renderUnifiedRoster(lastDataset, query);
      }
      return;
    }
    const pill = e.target.closest("[data-focus-char]");
    if (!pill) return;
    const ch = pill.dataset.focusChar;
    metaState.focus = metaState.focus === ch ? null : ch;
    renderMeta();
  });
}

function buildFocusBadgeHtml() {
  if (!metaState.focus) return "";
  return ` <button type="button" class="meta-focus-chip" data-clear-focus="1" title="Click to clear focus">Focus: ${escapeHtml(metaState.focus)} ×</button>`;
}

function formatBossFitTitle(bossCount, bossNames, isFiltered) {
  if (!bossCount) return "Boss spread unavailable";
  const mode = bossCount >= 3 ? "Allrounder" : (bossCount === 2 ? "Flex (2 bosses)" : "Specialist (1 boss)");
  const scope = isFiltered ? " (across round scope)" : "";
  return `${mode}${scope}: ${bossNames.join(", ")}`;
}

function renderUnifiedRoster(data, query) {
  const { charList, pairList, teamList, minSamples, isBossFiltered } = data;
  const thead = document.getElementById("meta-roster-thead");
  const tbody = document.getElementById("meta-roster-tbody");
  const titleEl = document.getElementById("meta-roster-title");
  const subEl = document.getElementById("meta-roster-sub");
  const wrap = tbody?.closest(".table-wrap");
  if (!thead || !tbody) return;

  if (wrap) {
    wrap.style.maxHeight = "520px";
    wrap.style.overflowY = "auto";
  }

  const sortArrow = (activeKey, dir, key) => (activeKey === key ? (dir === 1 ? " ↑" : " ↓") : "");
  const focusChip = buildFocusBadgeHtml();
  const hasFocus = Boolean(metaState.focus);

  if (metaState.rosterView === "teams") {
    if (titleEl) titleEl.innerHTML = `Used Teams (5er)${focusChip}`;
    const teamMinSamples = 2;
    const key = metaState.teamSortKey === "bossCount" ? "avgDmg" : metaState.teamSortKey;
    const dir = metaState.teamSortDir;
    const filtered = teamList
      .filter((t) => (!metaState.hideLowSample || t.count >= teamMinSamples))
      .filter((t) => !metaState.focus || t.members.includes(metaState.focus))
      .filter((t) => !query || t.label.toLowerCase().includes(query))
      .sort((a, b) => (key === "label" ? a.label.localeCompare(b.label) : (a[key] - b[key])) * dir);

    const rows = metaState.showAllTeams ? filtered : filtered.slice(0, 60);
    if (subEl) {
      subEl.textContent = `${rows.length} / ${filtered.length} teams${metaState.hideLowSample ? ` (≥${teamMinSamples} runs)` : ""}.`;
    }
    thead.innerHTML = `
      <tr>
        <th class="sortable" data-sort="label">Team${sortArrow(key, dir, "label")}</th>
        <th class="sortable num" data-sort="count">Runs${sortArrow(key, dir, "count")}</th>
        <th class="sortable num" data-sort="pickRate">Share${sortArrow(key, dir, "pickRate")}</th>
        <th class="sortable num" data-sort="avgDmg">Avg DMG${sortArrow(key, dir, "avgDmg")}</th>
        <th class="sortable num" data-sort="medianDmg" title="Median (hover for Min–Max)">Median${sortArrow(key, dir, "medianDmg")}</th>
        <th class="sortable num" data-sort="maxDmg">Best Hit${sortArrow(key, dir, "maxDmg")}</th>
      </tr>`;

    let html = rows.length
      ? rows.map((t) => {
          const pills = t.members.map((name) => {
            const cls = name === metaState.focus ? "team-pill is-focus" : (hasFocus ? "team-pill is-dimmed" : "team-pill");
            const av = metaState.showAvatars ? buildAvatarImgHtml(name, "#94a3b8") : "";
            return `<button type="button" class="${cls}" data-focus-char="${escapeHtml(name)}">${av}<span>${escapeHtml(name)}</span></button>`;
          }).join("");
          const medTitle = escapeHtml(`Min: ${fmtShort(t.minDmg)} · Median: ${fmtShort(t.medianDmg)} · Max: ${fmtShort(t.maxDmg)}`);
          return `
            <tr>
              <td><div class="team-pills">${pills}</div></td>
              <td class="num">${t.count}</td>
              <td class="num">${t.pickRate.toFixed(1)}%</td>
              <td class="num">${fmtShort(t.avgDmg)}</td>
              <td class="num muted" title="${medTitle}">${fmtShort(t.medianDmg)}</td>
              <td class="num">${fmtShort(t.maxDmg)}</td>
            </tr>`;
        }).join("")
      : `<tr><td colspan="6" class="card-note" style="text-align:center;padding:16px;">No teams match the current filter.</td></tr>`;

    if (filtered.length > 60) {
      html += `<tr><td colspan="6" style="text-align:center;padding:10px;"><button type="button" class="btn btn-sm" data-toggle-all-teams="1">${metaState.showAllTeams ? "Show top 60" : `Show all ${filtered.length} teams`}</button></td></tr>`;
    }
    tbody.innerHTML = html;
    if (metaState.showAvatars) attachAvatarFallbacks(tbody);
    return;
  }

  if (metaState.rosterView === "duos") {
    if (titleEl) titleEl.innerHTML = `${metaState.focus ? `Best Partners for ${escapeHtml(metaState.focus)}` : "Top Synergies & Duos"}${focusChip}`;
    const duoMinSamples = Math.max(2, Math.min(minSamples, 3));
    const key = metaState.duoSortKey === "bossCount" ? "count" : metaState.duoSortKey;
    const dir = metaState.duoSortDir;
    const filtered = pairList
      .filter((p) => (!metaState.hideLowSample || p.count >= duoMinSamples))
      .filter((p) => !metaState.focus || p.a === metaState.focus || p.b === metaState.focus)
      .filter((p) => !query || `${p.a} ${p.b}`.toLowerCase().includes(query))
      .sort((a, b) => (key === "label" ? `${a.a} ${a.b}`.localeCompare(`${b.a} ${b.b}`) : (a[key] - b[key])) * dir);

    const rows = filtered.slice(0, 60);
    if (subEl) {
      subEl.textContent = `${rows.length} / ${filtered.length} duos${metaState.hideLowSample ? ` (≥${duoMinSamples} runs)` : ""} · Hover Duo for Boss-Fit · Enabler marks tagged buffers.`;
    }
    thead.innerHTML = `
      <tr>
        <th class="sortable" data-sort="label">Duo${sortArrow(key, dir, "label")}</th>
        <th class="sortable num" data-sort="count">Runs${sortArrow(key, dir, "count")}</th>
        <th class="sortable num" data-sort="pickRate">Pick %${sortArrow(key, dir, "pickRate")}</th>
        <th class="sortable num" data-sort="avgDmg">Avg DMG${sortArrow(key, dir, "avgDmg")}</th>
        <th class="sortable num" data-sort="medianDmg" title="Median (hover for Min–Max)">Median${sortArrow(key, dir, "medianDmg")}</th>
        <th class="sortable num" data-sort="lift">Lift${sortArrow(key, dir, "lift")}</th>
        <th class="sortable num" data-sort="maxDmg">Best Hit${sortArrow(key, dir, "maxDmg")}</th>
      </tr>`;

    tbody.innerHTML = rows.length
      ? rows.map((p) => {
          const cls = p.lift > 5e6 ? "lift-pos" : (p.lift < -5e6 ? "lift-neg" : "lift-neu");
          const medTitle = escapeHtml(`Min: ${fmtShort(p.minDmg)} · Median: ${fmtShort(p.medianDmg)} · Max: ${fmtShort(p.maxDmg)}`);
          const bossTitle = escapeHtml(formatBossFitTitle(p.bossCount, p.bossNames, isBossFiltered));
          const enablerTip = p.enablerNames.length ? escapeHtml(`Enabler: ${p.enablerNames.join(", ")}`) : "";
          const allrounderBadge = p.bossCount >= 3 ? ` <span class="boss-fit-dot" title="${bossTitle}">★</span>` : "";
          return `
            <tr title="${bossTitle}">
              <td class="duo-name">
                <button type="button" class="team-pill${p.a === metaState.focus ? " is-focus" : (hasFocus ? " is-dimmed" : "")}" data-focus-char="${escapeHtml(p.a)}">${escapeHtml(p.a)}</button>
                <span class="duo-plus">+</span>
                <button type="button" class="team-pill${p.b === metaState.focus ? " is-focus" : (hasFocus ? " is-dimmed" : "")}" data-focus-char="${escapeHtml(p.b)}">${escapeHtml(p.b)}</button>
                ${p.isEnablerPair ? ` <span class="role-tag role-tag--enabler" title="${enablerTip}">Enabler</span>` : ""}
                ${allrounderBadge}
              </td>
              <td class="num">${p.count}</td>
              <td class="num">${p.pickRate.toFixed(1)}%</td>
              <td class="num">${fmtShort(p.avgDmg)}</td>
              <td class="num muted" title="${medTitle}">${fmtShort(p.medianDmg)}</td>
              <td class="num ${cls}">${p.lift >= 0 ? "+" : ""}${fmtShort(p.lift)}</td>
              <td class="num">${fmtShort(p.maxDmg)}</td>
            </tr>`;
        }).join("")
      : `<tr><td colspan="7" class="card-note" style="text-align:center;padding:16px;">No duos match the current filter.</td></tr>`;
    return;
  }

  if (titleEl) titleEl.innerHTML = `Character Performance &amp; Tiers${focusChip}`;
  const key = metaState.sortKey === "role" ? "avgDmg" : metaState.sortKey;
  const dir = metaState.sortDir;
  const tableRows = charList
    .filter((c) => (!metaState.hideLowSample || c.count >= minSamples))
    .filter((c) => !query || c.name.toLowerCase().includes(query))
    .sort((a, b) => (typeof a[key] === "string" ? a[key].localeCompare(b[key]) : a[key] - b[key]) * dir);

  if (subEl) {
    subEl.textContent = `${tableRows.length} characters${metaState.hideLowSample ? ` (≥${minSamples} runs)` : ""} · Hover Median for Min–Max · Click a row to focus.`;
  }
  thead.innerHTML = `
    <tr>
      <th class="sortable" data-sort="name">Character${sortArrow(key, dir, "name")}</th>
      <th class="sortable" data-sort="tierRank">Tier${sortArrow(key, dir, "tierRank")}</th>
      <th class="sortable" data-sort="roleTag">Role${sortArrow(key, dir, "roleTag")}</th>
      <th class="sortable num" data-sort="count">Runs${sortArrow(key, dir, "count")}</th>
      <th class="sortable num" data-sort="pickRate">Pick %${sortArrow(key, dir, "pickRate")}</th>
      <th class="sortable num" data-sort="adj" title="R10+, vs. the player's usual damage, without kill runs">Damage ±${sortArrow(key, dir, "adj")}</th>
      <th class="sortable num" data-sort="avgDmg">Avg DMG${sortArrow(key, dir, "avgDmg")}</th>
      <th class="sortable num" data-sort="medianDmg" title="Median (hover for Min–Max)">Median${sortArrow(key, dir, "medianDmg")}</th>
      <th class="sortable num" data-sort="delta">Delta${sortArrow(key, dir, "delta")}</th>
      <th class="sortable num" data-sort="maxDmg">Best Hit${sortArrow(key, dir, "maxDmg")}</th>
      <th class="sortable num" data-sort="kills">Kills${sortArrow(key, dir, "kills")}</th>
    </tr>`;

  tbody.innerHTML = tableRows.map((c) => {
    const roleCls = c.roleTag.includes("Enabler") ? "role-tag role-tag--enabler" : (c.roleTag.includes("DPS") ? "role-tag role-tag--dps" : "role-tag");
    const av = metaState.showAvatars ? buildAvatarImgHtml(c.name, "#94a3b8") : "";
    const medTitle = escapeHtml(`Min: ${fmtShort(c.minDmg)} · Median: ${fmtShort(c.medianDmg)} · Max: ${fmtShort(c.maxDmg)}`);
    const rowCls = c.name === metaState.focus
      ? "meta-row-clickable meta-row-selected"
      : (hasFocus ? "meta-row-clickable meta-row-dimmed" : "meta-row-clickable");
    return `
      <tr class="${rowCls}" data-focus-char="${escapeHtml(c.name)}">
        <td><span class="quad-item-left">${av}<strong>${escapeHtml(c.name)}</strong></span></td>
        <td><span class="${c.tier !== "–" ? `tier-badge tier-${c.tier}` : "card-note"}">${c.tier}</span></td>
        <td><span class="${roleCls}">${escapeHtml(c.roleTag)}</span></td>
        <td class="num">${c.count}</td>
        <td class="num">${c.pickRate.toFixed(1)}%</td>
        <td class="num">${c.adj === null ? "–" : fmtPct(c.adj)}</td>
        <td class="num">${fmtShort(c.avgDmg)}</td>
        <td class="num muted" title="${medTitle}">${fmtShort(c.medianDmg)}</td>
        <td class="num ${c.delta >= 0 ? "lift-pos" : "lift-neg"}">${c.delta >= 0 ? "+" : ""}${fmtShort(c.delta)}</td>
        <td class="num">${fmtShort(c.maxDmg)}</td>
        <td class="num">${c.kills}</td>
      </tr>
    `;
  }).join("");
  if (metaState.showAvatars) attachAvatarFallbacks(tbody);
}

export function renderMeta() {
  bindMetaEventsOnce();
  syncToggleButtons();

  const bVal = document.getElementById("meta-boss-filter")?.value || "all";
  const minSamples = parseInt(document.getElementById("meta-min-runs")?.value, 10) || 5;
  const query = (document.getElementById("meta-search")?.value || "").trim().toLowerCase();

  const runs = Array.isArray(EVENT_DATA?.runs) ? EVENT_DATA.runs : (Array.isArray(EVENT_DATA) ? EVENT_DATA : []);
  const roundRows = runs.filter((r) => metaState.round !== "r10" || (r.r ?? r.round ?? 10) >= 10);
  const isBossFiltered = bVal !== "all";
  const rows = roundRows.filter((r) => !isBossFiltered || (r.b ?? r.boss) === bVal);
  const totalRuns = rows.length || 1;
  const guildAvgDmg = rows.length ? rows.reduce((s, r) => s + (r.m ?? r.damage ?? 0), 0) / rows.length : 0;

  const scopeText = `${metaState.round === "r10" ? "R10+ (Scaled)" : "All Rounds (R1–R21)"} · ${isBossFiltered ? bossLabel(bVal) : "All Bosses"} · ${rows.length} runs · Guild Ø ${fmtShort(guildAvgDmg)}`;
  setText("meta-filter-summary", scopeText);

  const roundTeamBosses = {};
  const roundPairBosses = {};
  roundRows.forEach((r) => {
    const rawTeam = Array.isArray(r.c) ? r.c : (Array.isArray(r.team) ? r.team : []);
    const boss = r.b ?? r.boss ?? "";
    if (!boss) return;
    const uniq = [...new Set(rawTeam)].sort();
    for (let i = 0; i < uniq.length; i++) {
      for (let j = i + 1; j < uniq.length; j++) {
        const key = `${uniq[i]}||${uniq[j]}`;
        (roundPairBosses[key] ??= new Set()).add(boss);
      }
    }
    if (uniq.length) {
      const tKey = uniq.join(" | ");
      (roundTeamBosses[tKey] ??= new Set()).add(boss);
    }
  });

  const charMap = {};
  const pairMap = {};
  const teamMap = {};

  rows.forEach((r) => {
    const rawTeam = Array.isArray(r.c) ? r.c : (Array.isArray(r.team) ? r.team : []);
    const dmg = Number(r.m ?? r.damage ?? 0) || 0;
    const kills = Number(r.k ?? r.kills ?? 0) || 0;
    const boss = r.b ?? r.boss ?? "";
    const uniq = [...new Set(rawTeam)].sort();

    uniq.forEach((ch) => {
      charMap[ch] ??= { name: ch, count: 0, sum: 0, minDmg: Infinity, maxDmg: 0, dmgs: [], kills: 0 };
      charMap[ch].count += 1;
      charMap[ch].sum += dmg;
      charMap[ch].minDmg = Math.min(charMap[ch].minDmg, dmg);
      charMap[ch].maxDmg = Math.max(charMap[ch].maxDmg, dmg);
      charMap[ch].dmgs.push(dmg);
      charMap[ch].kills += kills;
    });
    for (let i = 0; i < uniq.length; i++) {
      for (let j = i + 1; j < uniq.length; j++) {
        const key = `${uniq[i]}||${uniq[j]}`;
        pairMap[key] ??= { a: uniq[i], b: uniq[j], count: 0, sum: 0, minDmg: Infinity, maxDmg: 0, dmgs: [], kills: 0, bosses: new Set() };
        pairMap[key].count += 1;
        pairMap[key].sum += dmg;
        pairMap[key].minDmg = Math.min(pairMap[key].minDmg, dmg);
        pairMap[key].maxDmg = Math.max(pairMap[key].maxDmg, dmg);
        pairMap[key].dmgs.push(dmg);
        pairMap[key].kills += kills;
        if (boss) pairMap[key].bosses.add(boss);
      }
    }
    if (uniq.length) {
      const tKey = uniq.join(" | ");
      teamMap[tKey] ??= { label: tKey, members: uniq, count: 0, sum: 0, minDmg: Infinity, maxDmg: 0, dmgs: [], bosses: new Set() };
      teamMap[tKey].count += 1;
      teamMap[tKey].sum += dmg;
      teamMap[tKey].minDmg = Math.min(teamMap[tKey].minDmg, dmg);
      teamMap[tKey].maxDmg = Math.max(teamMap[tKey].maxDmg, dmg);
      teamMap[tKey].dmgs.push(dmg);
      if (boss) teamMap[tKey].bosses.add(boss);
    }
  });

  const charList = Object.values(charMap).map((c) => {
    const avgDmg = c.sum / c.count;
    const medianDmg = medianOf(c.dmgs);
    const pickRate = (c.count / totalRuns) * 100;
    const bossSel = document.getElementById("meta-boss-filter").value;
    const adj = adjustedScore(EVENT_DATA.filter((r) => (bossSel === "all" || r.b === bossSel) && r.c.includes(c.name)))?.value ?? null;
    const { tier, rank } = computeTier(adj, c.count, minSamples);
    return {
      ...c,
      minDmg: Number.isFinite(c.minDmg) ? c.minDmg : 0,
      avgDmg,
      adj,
      medianDmg,
      pickRate,
      delta: avgDmg - guildAvgDmg,
      tier,
      tierRank: rank,
      roleTag: CHARACTER_CONFIG[c.name]?.roleTag || "Flex / Untagged"
    };
  });

  const pairList = Object.values(pairMap).map((p) => {
    const key = `${p.a}||${p.b}`;
    const avgDmg = p.sum / p.count;
    const medianDmg = medianOf(p.dmgs);
    const expected = ((charMap[p.a].sum / charMap[p.a].count) + (charMap[p.b].sum / charMap[p.b].count)) / 2;
    const enablerNames = [p.a, p.b].filter((name) => (CHARACTER_CONFIG[name]?.roleTag || "").includes("Enabler"));
    const spreadSet = roundPairBosses[key] || p.bosses;
    const bossNames = [...spreadSet].map(bossLabel).sort();
    return {
      ...p,
      minDmg: Number.isFinite(p.minDmg) ? p.minDmg : 0,
      avgDmg,
      medianDmg,
      pickRate: (p.count / totalRuns) * 100,
      lift: avgDmg - expected,
      isEnablerPair: enablerNames.length > 0,
      enablerNames,
      bossCount: bossNames.length,
      bossNames
    };
  });

  const teamList = Object.values(teamMap).map((t) => {
    const spreadSet = roundTeamBosses[t.label] || t.bosses;
    const bossNames = [...spreadSet].map(bossLabel).sort();
    return {
      label: t.label,
      members: t.members,
      count: t.count,
      pickRate: (t.count / totalRuns) * 100,
      avgDmg: t.sum / t.count,
      medianDmg: medianOf(t.dmgs),
      minDmg: Number.isFinite(t.minDmg) ? t.minDmg : 0,
      maxDmg: t.maxDmg,
      bossCount: bossNames.length,
      bossNames
    };
  });

  const qualChars = charList.filter((c) => c.count >= minSamples);
  const pickSorted = qualChars.map((c) => c.pickRate).sort((a, b) => a - b);
  const medPick = pickSorted.length ? pickSorted[Math.floor(pickSorted.length / 2)] : 10;

  charList.forEach((c) => {
    if (c.count < minSamples) { c.quad = "low"; c.role = "Low sample"; }
    else if (c.pickRate >= medPick && c.avgDmg >= guildAvgDmg) { c.quad = "core"; c.role = "Meta Core"; }
    else if (c.pickRate < medPick && c.avgDmg >= guildAvgDmg) { c.quad = "scaler"; c.role = "Niche Carry"; }
    else if (c.pickRate >= medPick && c.avgDmg < guildAvgDmg) { c.quad = "glue"; c.role = "Staple Flex"; }
    else { c.quad = "situational"; c.role = "Situational"; }
  });

  lastDataset = { charList, pairList, teamList, minSamples, isBossFiltered };

  const topPicked = [...charList].sort((a, b) => b.count - a.count)[0];
  const topCarry = [...qualChars].sort((a, b) => b.avgDmg - a.avgDmg)[0];
  const qualDuos = pairList.filter((p) => p.count >= minSamples);
  const topDuo = [...qualDuos].sort((a, b) => b.avgDmg - a.avgDmg)[0];
  const topSynergy = [...qualDuos].sort((a, b) => b.lift - a.lift)[0];

  const kpiWrap = document.getElementById("meta-kpis");
  if (kpiWrap) {
    kpiWrap.innerHTML = `
      <div class="insight-card">
        <div class="insight-kicker">Most Picked</div>
        <div class="insight-val">${topPicked ? escapeHtml(topPicked.name) : "–"}</div>
        <p class="insight-desc">${topPicked ? `${topPicked.count} runs (${topPicked.pickRate.toFixed(1)}%)` : "No data"}</p>
      </div>
      <div class="insight-card">
        <div class="insight-kicker">Highest Team DMG (incl.)</div>
        <div class="insight-val"><span>${topCarry ? fmtShort(topCarry.avgDmg) : "–"}</span></div>
        <p class="insight-desc">${topCarry ? `${escapeHtml(topCarry.name)} · Med ${fmtShort(topCarry.medianDmg)} (${topCarry.count} runs)` : "Lower min runs"}</p>
      </div>
      <div class="insight-card">
        <div class="insight-kicker">Strongest Duo (Team DMG)</div>
        <div class="insight-val insight-val--compact">${topDuo ? escapeHtml(`${topDuo.a} + ${topDuo.b}`) : "–"}</div>
        <p class="insight-desc">${topDuo ? `Ø ${fmtShort(topDuo.avgDmg)}${topDuo.isEnablerPair ? " · Enabler incl." : ""}` : "Lower min runs"}</p>
      </div>
      <div class="insight-card">
        <div class="insight-kicker">Best Synergy Lift</div>
        <div class="insight-val insight-val--compact">${topSynergy ? escapeHtml(`${topSynergy.a} + ${topSynergy.b}`) : "–"}</div>
        <p class="insight-desc">${topSynergy ? `${topSynergy.lift >= 0 ? "+" : ""}${fmtShort(topSynergy.lift)} vs. expected (${topSynergy.count} runs)` : "Lower min runs"}</p>
      </div>
    `;
  }

  const resetBtn = document.getElementById("meta-focus-reset");
  if (resetBtn) resetBtn.hidden = !metaState.focus;

  const isDuos = metaState.matrixMode === "duos";
  let xSplit = medPick;
  let matrixItems = [];
  if (isDuos) {
    const duoPool = qualDuos.filter((p) => !metaState.focus || p.a === metaState.focus || p.b === metaState.focus);
    const duoPR = duoPool.map((p) => p.pickRate).sort((a, b) => a - b);
    xSplit = duoPR.length ? duoPR[Math.floor(duoPR.length / 2)] : 5;
    matrixItems = duoPool.map((p) => ({
      label: `${p.a} + ${p.b}`,
      x: +p.pickRate.toFixed(1),
      y: p.avgDmg,
      medianDmg: p.medianDmg,
      minDmg: p.minDmg,
      maxDmg: p.maxDmg,
      r: Math.max(5, Math.min(16, 4 + Math.sqrt(p.count) * 1.1)),
      count: p.count,
      lift: p.lift,
      quad: p.pickRate >= xSplit ? (p.avgDmg >= guildAvgDmg ? "core" : "glue") : (p.avgDmg >= guildAvgDmg ? "scaler" : "situational")
    }));
  } else {
    matrixItems = qualChars.map((c) => {
      if (metaState.showAvatars) getAvatar(c.name);
      return {
        label: c.name,
        x: +c.pickRate.toFixed(1),
        y: c.avgDmg,
        medianDmg: c.medianDmg,
        minDmg: c.minDmg,
        maxDmg: c.maxDmg,
        r: metaState.showAvatars ? Math.max(7, Math.min(18, 6 + Math.sqrt(c.count) * 0.95)) : Math.max(6, Math.min(14, 5 + Math.sqrt(c.count) * 0.7)),
        count: c.count,
        roleTag: c.roleTag,
        quad: c.quad
      };
    });
  }

  const noteText = `X: Pick Rate % (split ${xSplit.toFixed(1)}%) · Y: Avg Team DMG (Guild Ø ${fmtShort(guildAvgDmg)})${metaState.focus ? ` · Focus: ${metaState.focus}` : ""}`;
  setText("meta-matrix-sub", noteText);

  const legendWrap = document.getElementById("meta-legend");
  if (legendWrap && !legendWrap.childElementCount) {
    legendWrap.innerHTML = `<div class="matrix-legend-strip">${QUAD_DEFS.map((q) => `<span class="q-chip ${q.chipCls}">${q.title} · ${q.desc}</span>`).join("")}</div>`;
  }

  const matrixSig = `${metaState.round}|${bVal}|${minSamples}|${metaState.matrixMode}|${metaState.focus || ""}|${metaState.showAvatars}|${rows.length}`;
  const matrixCanvas = document.getElementById("meta-matrix-canvas");
  if (matrixCanvas && matrixSig !== lastMatrixSig) {
    lastMatrixSig = matrixSig;
    mountChart("metaMatrix", matrixCanvas.id, {
      type: "bubble",
      plugins: [createMatrixPlugin(xSplit, guildAvgDmg, isDuos)],
      data: {
        datasets: QUAD_DEFS.map((qd) => ({
          label: qd.key,
          data: matrixItems.filter((it) => it.quad === qd.key),
          backgroundColor: `${QUAD_COLORS[qd.key]}99`,
          borderColor: QUAD_COLORS[qd.key],
          borderWidth: 1.5
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_, els) => {
          if (!els.length || isDuos) return;
          const chart = getChart("metaMatrix");
          const pt = chart?.data.datasets[els[0].datasetIndex].data[els[0].index];
          if (pt?.label) { metaState.focus = metaState.focus === pt.label ? null : pt.label; renderMeta(); }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const d = ctx.raw;
                const lines = [
                  `${d.label}${d.roleTag ? ` (${d.roleTag})` : ""}`,
                  `Pick Rate: ${d.x}% (${d.count} runs)`,
                  `Avg Team DMG: ${fmtShort(d.y)} (Med: ${fmtShort(d.medianDmg)})`,
                  `Range: ${fmtShort(d.minDmg)} – ${fmtShort(d.maxDmg)}`
                ];
                if (typeof d.lift === "number") lines.push(`Synergy Lift: ${d.lift >= 0 ? "+" : ""}${fmtShort(d.lift)}`);
                return lines;
              }
            }
          }
        },
        scales: baseScales(
          { title: { display: true, text: "Pick Rate (%)", color: "#94a3b8", font: { size: 11 } }, ticks: { color: "#94a3b8", callback: (v) => `${v}%` }, grid: { color: "#1e293b" } },
          { title: { display: true, text: "Avg Team DMG", color: "#94a3b8", font: { size: 11 } }, ticks: { color: "#94a3b8", callback: (v) => fmtShort(v) } }
        )
      }
    });
  }

  const quadWrap = document.getElementById("meta-quadrants");
  if (quadWrap) {
    const hasFocus = Boolean(metaState.focus);
    quadWrap.innerHTML = QUAD_DEFS.map((qd) => {
      const items = matrixItems.filter((it) => it.quad === qd.key).sort((a, b) => b.y - a.y);
      const body = items.length ? items.map((it) => {
        const avatarHtml = (isDuos || !metaState.showAvatars) ? "" : buildAvatarImgHtml(it.label, qd.color);
        const itemCls = !isDuos && hasFocus && it.label !== metaState.focus ? "quad-item is-dimmed" : "quad-item";
        return `<div class="${itemCls}" ${!isDuos ? `data-focus-char="${escapeHtml(it.label)}"` : ""}><span class="quad-item-left">${avatarHtml}<span>${escapeHtml(it.label)}</span></span><span class="quad-item-val">${fmtShort(it.y)} · ${it.x}%</span></div>`;
      }).join("") : `<div class="card-note" style="padding:6px;">None at min ${minSamples} runs</div>`;
      return `<details class="quad-card" open><summary class="quad-head"><span class="quad-title" style="color:${qd.color};">${qd.title}</span><span class="card-note">${items.length}</span></summary><div class="quad-list scroll-thin">${body}</div></details>`;
    }).join("");

    if (metaState.showAvatars) attachAvatarFallbacks(quadWrap);
    quadWrap.querySelectorAll("[data-focus-char]").forEach((el) => {
      el.addEventListener("click", () => {
        const ch = el.dataset.focusChar;
        metaState.focus = metaState.focus === ch ? null : ch;
        renderMeta();
      });
    });
  }

  renderUnifiedRoster(lastDataset, query);
}