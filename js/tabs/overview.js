import { EVENT_DATA } from "../data.js?v=25";
import { EVENT_META, STAGE_CONFIG } from "../config.js?v=25";
import { fmtShort, fmtDur, mountChart, baseScales, getHourFromRow, formatHourLabel } from "../core/format.js?v=25";

let showAllTop = false;
let use12h = false;
let hourlyView = "24h";
let roundMode = "own";

// derived from the data, so a new event needs no code changes
const LAST_ROUND = Math.max(...EVENT_DATA.map((r) => r.r));
const BOSS_COUNT = new Set(EVENT_DATA.map((r) => r.b)).size;
const INCOMPLETE = EVENT_DATA.filter((r) => r.r === LAST_ROUND && r.k).length < BOSS_COUNT ? LAST_ROUND : null;
const LAST_FULL = INCOMPLETE ? LAST_ROUND - 1 : LAST_ROUND;

export function renderOverview() {
  const totalDmg = EVENT_DATA.reduce((s, r) => s + r.m, 0);
  const totalRuns = EVENT_DATA.length;
  const totalKills = EVENT_DATA.reduce((s, r) => s + r.k, 0);
  const avgHit = totalDmg / totalRuns;
  const sortedDmgs = EVENT_DATA.map((r) => r.m).sort((a, b) => a - b);
  const medianHit = sortedDmgs[Math.floor(sortedDmgs.length / 2)];

  const bossStats = {};
  const pStats = {};
  EVENT_DATA.forEach((r) => {
    bossStats[r.b] ??= { sum: 0, count: 0 };
    bossStats[r.b].sum += r.m;
    bossStats[r.b].count += 1;

    pStats[r.p] ??= { p: r.p, sum: 0, count: 0, max: 0, kills: 0 };
    pStats[r.p].sum += r.m;
    pStats[r.p].count += 1;
    pStats[r.p].max = Math.max(pStats[r.p].max, r.m);
    pStats[r.p].kills += r.k;
  });

  const bossAvgList = Object.entries(bossStats)
    .map(([b, s]) => ({ b, avg: s.sum / s.count }))
    .sort((a, b) => b.avg - a.avg);
  const topPlayers = Object.values(pStats).sort((a, b) => b.sum - a.sum);
  const bestHitRow = EVENT_DATA.reduce((a, b) => (b.m > a.m ? b : a), EVENT_DATA[0]);

  const byRB = new Map();
  EVENT_DATA.forEach((r) => {
    if (!r.t || r.r < 2 || r.r > LAST_FULL) return;
    const key = `${r.r}|${r.b}`;
    if (!byRB.has(key)) byRB.set(key, []);
    byRB.get(key).push(r);
  });
  const durations = [];
  byRB.forEach((rows) => {
    const kills = rows.filter((x) => x.k === 1);
    if (!kills.length || rows.length < 2) return;
    const firstT = rows.reduce((m, x) => Math.min(m, new Date(x.t.replace(" ", "T")).getTime()), Infinity);
    const lastKillT = kills.reduce((m, x) => Math.max(m, new Date(x.t.replace(" ", "T")).getTime()), -Infinity);
    const mins = (lastKillT - firstT) / 60000;
    if (mins >= 1) durations.push({ bossName: STAGE_CONFIG[rows[0].b]?.displayName || rows[0].b, round: rows[0].r, mins });
  });

  let lifetimeVal = "–";
  let lifetimeDesc = `First run to kill (R2–R${LAST_FULL}, multi-hit)`;
  if (durations.length) {
    const shortest = durations.reduce((min, c) => (c.mins < min.mins ? c : min));
    const longest = durations.reduce((max, c) => (c.mins > max.mins ? c : max));
    const sortedM = durations.map((d) => d.mins).sort((a, b) => a - b);
    const mid = Math.floor(sortedM.length / 2);
    const medM = sortedM.length % 2 ? sortedM[mid] : (sortedM[mid - 1] + sortedM[mid]) / 2;
    lifetimeVal = `${fmtDur(medM)} med`;
    lifetimeDesc = `<div>${shortest.bossName} R${shortest.round} · Min ${fmtDur(shortest.mins)}</div><div>${longest.bossName} R${longest.round} · Max ${fmtDur(longest.mins)}</div>`;
  }

  document.getElementById("insights-container").innerHTML = `
    <div class="insight-card"><div class="insight-kicker">Total Guild Damage</div><div class="insight-val"><span>${fmtShort(totalDmg)}</span></div><p class="insight-desc">${totalKills} boss kills recorded</p></div>
    <div class="insight-card"><div class="insight-kicker">Single Best Hit</div><div class="insight-val"><span>${fmtShort(bestHitRow.m)}</span></div><p class="insight-desc">${bestHitRow.p} vs ${STAGE_CONFIG[bestHitRow.b]?.displayName || bestHitRow.b} (R${bestHitRow.r})</p></div>
    <div class="insight-card"><div class="insight-kicker">Guild Average Hit</div><div class="insight-val">${fmtShort(avgHit)}</div><p class="insight-desc">Median: ${fmtShort(medianHit)} across ${topPlayers.length} players</p></div>
    <div class="insight-card"><div class="insight-kicker">Boss Lifetime (Round Time)</div><div class="insight-val">${lifetimeVal}</div><p class="insight-desc">${lifetimeDesc}</p></div>
  `;

  const renderTopTable = () => {
    const list = showAllTop ? topPlayers : topPlayers.slice(0, 5);
    document.getElementById("top5-body").innerHTML = list.map((p, i) => `
      <tr><td>${i + 1}</td><td><strong>${p.p}</strong></td><td class="num">${fmtShort(p.sum)}</td><td class="num">${fmtShort(p.sum / p.count)}</td><td class="num">${fmtShort(p.max)}</td></tr>
    `).join("");
    document.getElementById("top5-wrap").classList.toggle("expanded", showAllTop);
    document.getElementById("toggle-all-players").textContent = showAllTop ? "Show top 5" : `Show all ${topPlayers.length}`;
    document.getElementById("top-list-note").textContent = showAllTop ? `All ${topPlayers.length} players by total damage dealt` : "Top 5 by total damage dealt";
  };
  renderTopTable();
  document.getElementById("toggle-all-players").onclick = () => { showAllTop = !showAllTop; renderTopTable(); };

  const carryTopInput = document.getElementById("carry-top-n");
  const carryDecBtn = document.getElementById("carry-dec-btn");
  const carryIncBtn = document.getElementById("carry-inc-btn");
  const carryTopVal = document.getElementById("carry-top-val");
  const carryPlayerSel = document.getElementById("carry-player-select");
  const carryCompareSel = document.getElementById("carry-compare-select");
  const carryResetBtn = document.getElementById("carry-reset-btn");
  const carryNote = document.getElementById("carry-card-note");
  const roundPlayerSel = document.getElementById("round-player-select");

  if (carryPlayerSel.options.length === 1) {
    topPlayers.forEach((p) => {
      carryPlayerSel.add(new Option(p.p, p.p));
      carryCompareSel.add(new Option(p.p, p.p));
      roundPlayerSel.add(new Option(p.p, p.p));
    });
  }

  const palette = ["#38bdf8", "#818cf8", "#34d399", "#fbbf24", "#f87171", "#a78bfa", "#2dd4bf", "#fb923c", "#60a5fa", "#f472b6"];
  const renderCarryChart = () => {
    const selPlayer = carryPlayerSel.value;
    const cmpPlayer = carryCompareSel.value;
    const topN = Math.max(1, Math.min(topPlayers.length, parseInt(carryTopInput.value, 10) || 3));
    carryDecBtn.disabled = !!selPlayer || topN <= 1;
    carryIncBtn.disabled = !!selPlayer || topN >= topPlayers.length;
    carryTopVal.textContent = `Top ${topN}`;
    carryCompareSel.disabled = !selPlayer;
    carryResetBtn.disabled = !selPlayer && !cmpPlayer;
    if (!selPlayer && cmpPlayer) carryCompareSel.value = "";

    let labels = [], data = [], bg = [];
    if (selPlayer && cmpPlayer && selPlayer !== cmpPlayer) {
      const p1 = topPlayers.find((p) => p.p === selPlayer);
      const p2 = topPlayers.find((p) => p.p === cmpPlayer);
      if (p1 && p2) {
        const diff = Math.abs(p1.sum - p2.sum);
        const leader = p1.sum >= p2.sum ? p1 : p2;
        labels = [p1.p, p2.p, "Rest of Guild"];
        data = [p1.sum, p2.sum, Math.max(0, totalDmg - p1.sum - p2.sum)];
        bg = ["#facc15", "#38bdf8", "#334155"];
        carryNote.textContent = `Diff: ${leader.p} leads by ${fmtShort(diff)} (${((diff / totalDmg) * 100).toFixed(2)}%)`;
      }
    } else if (selPlayer) {
      const p1 = topPlayers.find((p) => p.p === selPlayer);
      if (p1) {
        labels = [p1.p, "Rest of Guild"];
        data = [p1.sum, Math.max(0, totalDmg - p1.sum)];
        bg = ["#facc15", "#334155"];
        carryNote.textContent = `${p1.p}: ${fmtShort(p1.sum)} (${((p1.sum / totalDmg) * 100).toFixed(2)}% of guild DMG)`;
      }
    } else {
      const topSlice = topPlayers.slice(0, topN);
      const rem = topPlayers.slice(topN).reduce((s, p) => s + p.sum, 0);
      labels = topSlice.map((p) => p.p);
      data = topSlice.map((p) => p.sum);
      bg = topSlice.map((_, i) => palette[i % palette.length]);
      if (rem > 0) { labels.push("Rest of Guild"); data.push(rem); bg.push("#334155"); }
      carryNote.textContent = `Share of total guild damage · Top ${topN}`;
    }

    mountChart("carry", "chart-carry", {
      type: "doughnut",
      data: { labels, datasets: [{ data, backgroundColor: bg, borderColor: "#0b0e14", borderWidth: 2 }] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "right", labels: { color: "#cbd5e1", boxWidth: 12 } },
          tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${fmtShort(ctx.raw)} (${((ctx.raw / totalDmg) * 100).toFixed(2)}%)` } }
        }
      }
    });
  };

  carryResetBtn.onclick = () => { carryPlayerSel.value = ""; carryCompareSel.value = ""; renderCarryChart(); };
  carryDecBtn.onclick = () => { carryTopInput.value = String(Math.max(1, (parseInt(carryTopInput.value, 10) || 3) - 1)); renderCarryChart(); };
  carryIncBtn.onclick = () => { carryTopInput.value = String(Math.min(topPlayers.length, (parseInt(carryTopInput.value, 10) || 3) + 1)); renderCarryChart(); };
  carryPlayerSel.onchange = renderCarryChart;
  carryCompareSel.onchange = renderCarryChart;
  renderCarryChart();

  mountChart("bossAvg", "chart-boss-avg", {
    type: "bar",
    data: {
      labels: bossAvgList.map((x) => STAGE_CONFIG[x.b]?.displayName || x.b),
      datasets: [{ data: bossAvgList.map((x) => x.avg), backgroundColor: bossAvgList.map((x) => STAGE_CONFIG[x.b]?.color || "#38bdf8"), borderRadius: 6 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => fmtShort(ctx.raw) } } },
      scales: baseScales({}, { ticks: { color: "#94a3b8", callback: (v) => fmtShort(v) } })
    }
  });

  const tzSel = document.getElementById("tz-select");
  const tfBtn = document.getElementById("time-format-toggle");
  const tzBadge = document.getElementById("tz-badge");
  const renderHourlyChart = () => {
    const tzOffset = parseInt(tzSel.value, 10);
    const tzLabel = tzSel.options[tzSel.selectedIndex].dataset.label || EVENT_META.timezoneLabel || "CET (UTC+1)";
    if (tzBadge) tzBadge.textContent = tzLabel;
    tfBtn.style.display = hourlyView === "24h" ? "" : "none";

    if (hourlyView === "timeline") {
      const shiftMs = (tzOffset - 1) * 3600000;
      const valid = EVENT_DATA.filter((r) => r.t);
      const minMs = valid.reduce((m, r) => Math.min(m, new Date(r.t.replace(" ", "T")).getTime() + shiftMs), Infinity);
      const maxMs = valid.reduce((m, r) => Math.max(m, new Date(r.t.replace(" ", "T")).getTime() + shiftMs), -Infinity);
      const buckets = new Map();
      const dayMap = new Map();
      valid.forEach((r) => {
        const key = Math.floor((new Date(r.t.replace(" ", "T")).getTime() + shiftMs) / 3600000) * 3600000;
        buckets.set(key, (buckets.get(key) || 0) + 1);
        dayMap.set(key, r.d);
      });
      const labels = [], values = [];
      for (let t = Math.floor(minMs / 3600000) * 3600000; t <= Math.floor(maxMs / 3600000) * 3600000; t += 3600000) {
        const dt = new Date(t);
        const hh = String(dt.getUTCHours()).padStart(2, "0");
        labels.push(dayMap.get(t) ? [`${hh}:00`, `Day ${dayMap.get(t)}`] : [`${hh}:00`]);
        values.push(buckets.get(t) || 0);
      }
      mountChart("hourly", "chart-hourly", {
        type: "line",
        data: { labels, datasets: [{ data: values, borderColor: "#38bdf8", backgroundColor: "rgba(56,189,248,0.16)", fill: true, tension: 0.25, pointRadius: 1.5 }] },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${ctx.raw} hits (${tzLabel})` } } },
          scales: baseScales({ ticks: { color: "#94a3b8", maxRotation: 0, autoSkip: true, maxTicksLimit: 10 } }, { beginAtZero: true })
        }
      });
      return;
    }

    const counts = Array(24).fill(0);
    EVENT_DATA.forEach((r) => { const h = getHourFromRow(r, tzOffset); if (h !== null) counts[h] += 1; });
    mountChart("hourly", "chart-hourly", {
      type: "line",
      data: {
        labels: Array.from({ length: 24 }, (_, i) => formatHourLabel(i, use12h)),
        datasets: [{ data: counts, borderColor: "#38bdf8", backgroundColor: "rgba(56,189,248,0.16)", fill: true, tension: 0.35, pointRadius: 2.5 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${ctx.raw} hits (${tzLabel})` } } },
        scales: baseScales({ ticks: { color: "#94a3b8", maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } }, { beginAtZero: true })
      }
    });
  };
  document.querySelectorAll("#hourly-view-toggle button").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll("#hourly-view-toggle button").forEach((b) => b.classList.toggle("active", b === btn));
      hourlyView = btn.dataset.view;
      renderHourlyChart();
    };
  });
  tzSel.onchange = renderHourlyChart;
  tfBtn.onclick = () => { use12h = !use12h; tfBtn.textContent = use12h ? "12h" : "24h"; renderHourlyChart(); };
  renderHourlyChart();

  const renderRoundChart = () => {
    const selP = roundPlayerSel.value;
    const roundHits = {}, pHits = {}, roundDmg = {}, pDmg = {};
    EVENT_DATA.forEach((r) => {
      roundHits[r.r] = (roundHits[r.r] || 0) + 1;
      roundDmg[r.r] = (roundDmg[r.r] || 0) + r.m;
      if (selP && r.p === selP) { pHits[r.r] = (pHits[r.r] || 0) + 1; pDmg[r.r] = (pDmg[r.r] || 0) + r.m; }
    });
    document.getElementById("round-chart-note").textContent = INCOMPLETE ? `R${INCOMPLETE} highlighted as incomplete` : "";
  const rounds = Object.keys(roundHits).map(Number).sort((a, b) => a - b);
    const isDmg = roundMode === "damage";
    const totalMap = isDmg ? roundDmg : roundHits;
    const playerMap = isDmg ? pDmg : pHits;
    const datasets = selP ? [
      { label: `${selP} ${isDmg ? "DMG" : "hits"}`, data: rounds.map((r) => playerMap[r] || 0), backgroundColor: "#facc15", borderRadius: 4 },
      { label: `Other guild ${isDmg ? "DMG" : "hits"}`, data: rounds.map((r) => Math.max(0, totalMap[r] - (playerMap[r] || 0))), backgroundColor: rounds.map((r) => (r === INCOMPLETE ? "rgba(148,163,184,0.35)" : "rgba(56,189,248,0.35)")), borderRadius: 4 }
    ] : [{
      label: isDmg ? "Damage per Round" : "Hits per Round",
      data: rounds.map((r) => totalMap[r]),
      backgroundColor: rounds.map((r) => (r === INCOMPLETE ? "rgba(148,163,184,0.45)" : "#38bdf8")),
      borderRadius: 5
    }];

    document.getElementById("round-chart-title").textContent = isDmg ? "Damage per Round" : "Hits Needed per Round";
    mountChart("roundHits", "chart-round-hits", {
      type: "bar",
      data: { labels: rounds.map((r) => (r === INCOMPLETE ? `R${r} (inc.)` : `R${r}`)), datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: !!selP, labels: { color: "#cbd5e1", boxWidth: 12 } } },
        scales: baseScales(
          { stacked: !!selP },
          { stacked: !!selP, beginAtZero: true, ticks: { color: "#94a3b8", callback: (v) => (isDmg ? fmtShort(v) : v) } }
        )
      }
    });
  };
  document.querySelectorAll("#round-mode-toggle button").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll("#round-mode-toggle button").forEach((b) => b.classList.toggle("active", b === btn));
      roundMode = btn.dataset.mode;
      renderRoundChart();
    };
  });
  roundPlayerSel.onchange = renderRoundChart;
  renderRoundChart();
}
