// Guild tags and target scope. Manual entries win over the automatic guess.
import { CHARACTERS, KEYWORDS } from "../characters.js?v=35";

// your own list: name -> tags
export const GUILD_TAGS = {
  "Sportsmaxx": ["Area Damage", "Defense Down", "Damage Amplification"]
};
// confirmed in game: name -> { "Ultimate": "All enemies", "Passive 2": "Single target" }
export const SCOPE = {};

export function guildTags(name) {
  if (GUILD_TAGS[name]) return { tags: GUILD_TAGS[name], auto: false };
  const found = new Set();
  for (const a of CHARACTERS[name]?.kit || []) {
    const text = [a.text, ...a.levels].join(" ");
    for (const [word, info] of Object.entries(KEYWORDS)) {
      if (!new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(text)) continue;
      const type = info.split(/[:·]/)[0];
      if (/debuff/i.test(type)) found.add("Debuff");
      else if (/control|cc/i.test(type)) found.add("CC");
      else if (/buff/i.test(type)) found.add("Buff");
    }
    if (/(enem|target)[^.]*\b(lose|loses|reduces?d?)\b/i.test(text)) found.add("Debuff");
    if (/\b(stun|silence|freeze|knocks?|immobiliz)/i.test(text)) found.add("CC");
    if (/all(ies| allies)[^.]*\b(gain|restore|grant)/i.test(text)) found.add("Buff");
  }
  return { tags: [...found].sort(), auto: true };
}

// sure = the text names the targets explicitly
export function scopeOf(name, ability) {
  const manual = SCOPE[name]?.[ability.slot.replace(/ \(.*/, "")];
  if (manual) return { label: manual, sure: true };
  const t = ability.text;
  const found = new Set();
  for (const m of t.matchAll(/\b(all )?(enemies|allies) within (\d+) tiles?/gi))
    found.add(`${/allies/i.test(m[2]) ? "Allies" : "Area"} · ${m[3]} tile${m[3] > 1 ? "s" : ""}`);
  for (const m of t.matchAll(/(\d+)-tile radius/gi)) found.add(`Area · ${m[1]} tiles`);
  if (/\ball enemies\b(?! (within|except|inside|in ))/i.test(t)) found.add("All enemies");
  if (/\ball allies\b(?! (within|in ))/i.test(t)) found.add("All allies");
  if (/\b(one|a single) enemy\b/i.test(t)) found.add("Single target");
  if (found.size) return { label: [...found].join(" + "), sure: true };
  if (/\b(the|its|his|her) target\b|\ban enemy\b/i.test(t)) return { label: "Single target?", sure: false };
  if (/Attack|HP|Energy|Defense|Shield/.test(t)) return { label: "Self?", sure: false };
  return { label: "?", sure: false };
}
