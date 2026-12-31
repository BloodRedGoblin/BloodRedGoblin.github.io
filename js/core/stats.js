// Stat model for every unit.
//
//   stat(L, A) = base + (table(L) + table(A)) * growth / 10000
//
// table() is the game's cumulative level table, growth is the per-unit multiplier
// from the datamine (stored x10000). Ascension A uses the same table; the default
// assumes the highest ascension step, which is what the level 100 reference used.
//
// Deliberately not included: gallery, artifacts, badges, bonds, class guild bonuses
// and percentage passives. Those are additive or account-specific, so they are not
// part of a value that every guild member can compare against.
import { UNIT_STATS } from "../data/unitstats.js";
import { ROLES } from "../config.js";

export const MAX_LEVEL = 100;
export const MAX_ASCENSION = 100;

// Cumulative level table at level 100, per stat. HP is the reference, ATK and DEF
// are derived from it with the game's fixed ratios (54900 / 3660 = 15, / 1830 = 30).
const TABLE_HP_100 = 54900;
const TABLE_DIVISOR = { hp: 1, atk: 15, def: 30 };

// HP gained per level, as ten bands. Level 1 has no gain yet.
const BANDS = [
  [2, 10, 100],
  [11, 20, 200],
  [21, 30, 300],
  [31, 40, 400],
  [41, 50, 500],
  [51, 60, 600],
  [61, 70, 700],
  [71, 80, 800],
  [81, 90, 900],
  [91, 100, 1000]
];

const cache = new Map();

// Cumulative HP table value at a given step (1 to 100).
export function tableValue(step) {
  const s = Math.max(1, Math.min(MAX_LEVEL, Math.floor(step)));
  if (cache.has(s)) return cache.get(s);
  let total = 0;
  for (const [from, to, gain] of BANDS) {
    if (s < from) break;
    total += (Math.min(s, to) - from + 1) * gain;
  }
  cache.set(s, total);
  return total;
}

export const STAT_KEYS = ["hp", "atk", "def"];
export const STAT_LABELS = { hp: "HP (Lv. 100)", atk: "Attack (Lv. 100)", def: "Defense (Lv. 100)" };
export const STAT_NAMES = { hp: "HP", atk: "Attack", def: "Defense" };

export function hasStats(name) {
  return Boolean(UNIT_STATS[name]);
}

// Stat value for a unit at a level and ascension step. Both default to the maximum.
export function statAt(name, stat, level = MAX_LEVEL, ascension = MAX_ASCENSION) {
  const unit = UNIT_STATS[name];
  if (!unit || !unit[stat]) return null;
  const [base, growth] = unit[stat];
  const table = (tableValue(level) + tableValue(ascension)) / TABLE_DIVISOR[stat];
  return base + (table * growth) / 10000;
}

export function formatStat(value) {
  if (value == null || !Number.isFinite(value)) return "–";
  return Math.round(value).toLocaleString("en-US");
}

// Tiers are used instead of exact ranks: the underlying values carry about one
// percent of uncertainty, which is wider than the gap between many neighbours.
// Two questions need different bases:
//   tierOf   - distance from the median of all units (magnitude). A rank boundary
//              would sit on gaps of well under one percent, so a fraction of a
//              percent would decide the tier.
//   thirdOf  - rank inside a group (standing), either the rarity or the role. A
//              fixed threshold would collapse those scales, because inside a group
//              almost every unit sits close to the group median.
// Being "Low" in a group does not mean the unit is weak.
const TIER_LABELS = ["Low", "Mid", "High"];
const RARITIES = ["R", "SR", "SSR"];
const TIER_THRESHOLD = 0.1; // 10 percent away from the median

// A scope is null for all units, or { type: "rarity" | "role", value } for a group.
const values = {};
const medians = {};
const thirds = {};
const scales = {};

const keyOf = (stat, scope) => `${stat}:${scope ? `${scope.type}:${scope.value}` : "all"}`;

export function rarityOf(name) {
  return UNIT_STATS[name]?.rarity || null;
}

export function roleOf(name) {
  return Object.keys(ROLES).find((r) => ROLES[r].includes(name)) || null;
}

function namesIn(scope) {
  if (!scope) return Object.keys(UNIT_STATS);
  if (scope.type === "role") return (ROLES[scope.value] || []).filter((n) => UNIT_STATS[n]);
  return Object.keys(UNIT_STATS).filter((n) => UNIT_STATS[n].rarity === scope.value);
}

function valuesIn(stat, scope) {
  const key = keyOf(stat, scope);
  if (!values[key]) {
    values[key] = namesIn(scope)
      .map((n) => statAt(n, stat))
      .filter((v) => v != null)
      .sort((a, b) => a - b);
  }
  return values[key];
}

function medianIn(stat, scope) {
  const key = keyOf(stat, scope);
  if (medians[key] == null) {
    const list = valuesIn(stat, scope);
    const middle = list.length / 2;
    medians[key] = list.length % 2 ? list[Math.floor(middle)] : (list[middle - 1] + list[middle]) / 2;
  }
  return medians[key];
}

// The values where a group splits into thirds by rank.
function thirdsIn(stat, scope) {
  const key = keyOf(stat, scope);
  if (!thirds[key]) {
    const list = valuesIn(stat, scope);
    const third = list.length / 3;
    thirds[key] = [list[Math.floor(third)], list[Math.floor(third * 2)]];
  }
  return thirds[key];
}

function rankIn(stat, value, scope) {
  const list = valuesIn(stat, scope);
  const below = list.filter((v) => v < value).length;
  const equal = list.filter((v) => v === value).length;
  return { index: below + (equal - 1) / 2, total: list.length };
}

// Range and tier boundaries of a stat, so a bar can place units on one scale.
function scaleIn(stat, scope) {
  const key = keyOf(stat, scope);
  if (!scales[key]) {
    const list = valuesIn(stat, scope);
    let low;
    let high;
    if (scope) {
      [low, high] = thirdsIn(stat, scope);
    } else {
      const median = medianIn(stat, null);
      low = median * (1 - TIER_THRESHOLD);
      high = median * (1 + TIER_THRESHOLD);
    }
    scales[key] = { min: list[0], max: list[list.length - 1], low, high };
  }
  return scales[key];
}

// Where a value sits on a scale, as a fraction from 0 (lowest) to 1 (highest).
function positionIn(value, scale) {
  if (value == null || scale.max === scale.min) return 0.5;
  return Math.max(0, Math.min(1, (value - scale.min) / (scale.max - scale.min)));
}

// Bar geometry for one stat on one scope: the marker position and the zone edges.
// Groups are drawn by rank, because their tier is a rank: equal thirds and a marker
// on the rank. A value scale would draw a lopsided bar whenever one unit of the
// group sits far from the rest, which says nothing about standing.
function barFor(stat, value, scope) {
  if (scope) {
    const rank = rankIn(stat, value, scope);
    const steps = rank.total > 1 ? rank.total - 1 : 0;
    return {
      rank,
      position: steps ? rank.index / steps : 0.5,
      zone: steps
        ? [Math.floor(rank.total / 3) / steps, Math.floor((rank.total * 2) / 3) / steps]
        : [1 / 3, 2 / 3]
    };
  }
  const scale = scaleIn(stat, scope);
  return {
    rank: null,
    position: positionIn(value, scale),
    zone: [positionIn(scale.low, scale), positionIn(scale.high, scale)]
  };
}

// Signed distance from a median as a fraction, e.g. 0.18 for 18 percent above.
export function spreadOf(stat, value, scope = null) {
  const median = medianIn(stat, scope);
  if (value == null || !median) return null;
  return value / median - 1;
}

// "Low", "Mid" or "High" by distance from the median of all units.
export function tierOf(stat, value) {
  const median = medianIn(stat, null);
  if (value == null || !median) return null;
  if (value > median * (1 + TIER_THRESHOLD)) return TIER_LABELS[2];
  if (value < median * (1 - TIER_THRESHOLD)) return TIER_LABELS[0];
  return TIER_LABELS[1];
}

// "Low", "Mid" or "High" by rank inside a group: its lowest, middle or top third.
export function thirdOf(stat, value, scope) {
  if (value == null || !scope) return null;
  const [low, mid] = thirdsIn(stat, scope);
  return value < low ? TIER_LABELS[0] : value < mid ? TIER_LABELS[1] : TIER_LABELS[2];
}

export { RARITIES, TIER_THRESHOLD };

// The three computed Lv. 100 stats of a character, ready for rendering: the value,
// the distance from three medians (all units, its rarity, its role) and the bars.
export function computedStats(name) {
  if (!hasStats(name)) return [];
  const rarity = rarityOf(name);
  const role = roleOf(name);
  const rarityScope = rarity ? { type: "rarity", value: rarity } : null;
  const roleScope = role ? { type: "role", value: role } : null;
  return STAT_KEYS.map((stat) => {
    const value = statAt(name, stat);
    const all = barFor(stat, value, null);
    const own = rarityScope ? barFor(stat, value, rarityScope) : null;
    const byRole = roleScope ? barFor(stat, value, roleScope) : null;
    return {
      key: stat,
      label: STAT_LABELS[stat],
      value: formatStat(value),
      number: value,
      spread: spreadOf(stat, value),
      tier: tierOf(stat, value),
      position: all.position,
      zone: all.zone,
      rarity,
      raritySpread: own ? spreadOf(stat, value, rarityScope) : null,
      rarityTier: own ? thirdOf(stat, value, rarityScope) : null,
      rarityRank: own?.rank ?? null,
      rarityPosition: own?.position ?? 0.5,
      rarityZone: own?.zone ?? [1 / 3, 2 / 3],
      role,
      roleSpread: byRole ? spreadOf(stat, value, roleScope) : null,
      roleTier: byRole ? thirdOf(stat, value, roleScope) : null,
      roleRank: byRole?.rank ?? null,
      rolePosition: byRole?.position ?? 0.5,
      roleZone: byRole?.zone ?? [1 / 3, 2 / 3]
    };
  });
}

// Flat numeric stats for calculations such as loadout sums. Missing units give 0.
export function baseStatValues(name) {
  return {
    hp: statAt(name, "hp") || 0,
    atk: statAt(name, "atk") || 0,
    def: statAt(name, "def") || 0
  };
}

export const STATS_NOTE =
  "Lv. 100, max ascension, uninvested: calculated from base stats and growth (t_attBean, 2026-12-09), " +
  "accurate to about ±1%.";
