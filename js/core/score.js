// Player-adjusted performance. Only R10+ non-kill runs with a full lineup:
// kill runs end at the boss's remaining HP, so their damage is cut off.
import { EVENT_DATA } from "../data.js?v=25";

const K = 5; // shrinkage: pulls small samples towards 0
const median = (a) => {
  const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const groupBy = (arr, fn) => arr.reduce((map, x) => map.set(fn(x), [...(map.get(fn(x)) || []), x]), new Map());

const usable = EVENT_DATA.filter((r) => r.r >= 10 && !r.k && r.c.length === 5);
const bossBase = new Map([...groupBy(usable, (r) => r.b)].map(([b, rs]) => [b, median(rs.map((r) => Math.log(r.m)))]));
const residual = (r) => Math.log(r.m) - bossBase.get(r.b);
const playerBase = new Map(
  [...groupBy(usable, (r) => r.p)].filter(([, rs]) => rs.length >= 3).map(([p, rs]) => [p, median(rs.map(residual))])
);

// Relative damage vs. the same player's usual level (0.1 = +10%), or null without data.
export function adjustedScore(runs) {
  const e = runs
    .filter((r) => r.r >= 10 && !r.k && r.c.length === 5 && playerBase.has(r.p))
    .map((r) => residual(r) - playerBase.get(r.p));
  return e.length ? { value: Math.expm1(e.reduce((s, x) => s + x, 0) / (e.length + K)), n: e.length } : null;
}

export const fmtPct = (v) => `${v >= 0 ? "+" : ""}${Math.round(v * 100)}%`;
