export const fmtNum = (n) => new Intl.NumberFormat("en-US").format(Math.round(n));
export const fmtShort = (n) => (n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : fmtNum(n));
export const fmtDur = (mins) => {
  if (mins < 60) return `${Math.round(mins)} min`;
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return m ? `${h}h ${m}m` : `${h}h`;
};

const charts = {};
export function mountChart(key, canvasId, config) {
  charts[key]?.destroy();
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;
  charts[key] = new Chart(canvas, config);
  return charts[key];
}

export function getChart(key) {
  return charts[key] || null;
}

export const baseScales = (xCfg = {}, yCfg = {}) => ({
  x: { ticks: { color: "#94a3b8" }, grid: { display: false }, ...xCfg },
  y: { ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" }, ...yCfg }
});

export function getHourFromRow(r, tzOffset = 1) {
  if (!r.t) return null;
  const d = new Date(r.t.replace(" ", "T"));
  if (isNaN(d.getTime())) return null;
  return ((d.getHours() + (tzOffset - 1)) % 24 + 24) % 24;
}

export function formatHourLabel(h, use12h) {
  if (!use12h) return `${String(h).padStart(2, "0")}:00`;
  return `${h % 12 === 0 ? 12 : h % 12}${h < 12 ? "AM" : "PM"}`;
}
