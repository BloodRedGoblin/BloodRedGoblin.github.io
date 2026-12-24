// Character sheets. Add one entry per character; names must match ROLES in config.js.
// status of this file: only Formaggio, taken from the guild document.
export const CHARACTERS = {
  "Formaggio": {
    rarity: "SR", range: "1 (Melee)", keywords: ["Area Damage", "Forced Displacement", "Stealth"],
    stats: { "Attack (Lv. 100)": "19,800", "Defense (Lv. 100)": "6,847", "HP (Lv. 100)": "252,800",
      "Energy at battle start": "400", "Energy regeneration per second": "21", "Movement speed": "300" },
    statsNote: "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured.",
    kit: [
      { slot: "Ultimate", name: "Way of Assassination", text: "Throws a shrunken car: 600% of Attack to all enemies within 1 tile of the target and an 80% chance to Stun them for 4 s. Afterwards all enemies except the primary target are knocked back 2 tiles from it.", levels: ["Stun 85%, 700%", "90%, 800%", "100%, 1000%"] },
      { slot: "Skill", name: "Kill Every One of You", text: "Tiny Feet strikes the target: 200% of Attack and an 80% chance to Shrink it for 3 s. Cooldown 14 s.", levels: ["cooldown 12 s, 250%, 85%", "cooldown 10 s, 300%, 90%"] },
      { slot: "Passive 1 (★2)", name: "It Can't Be Helped", text: "+10% Attack and Max HP.", levels: ["+15%", "+20%"] },
      { slot: "Passive 2 (★3)", name: "Assassination Is What We're Good At", text: "When HP falls below 30%, he becomes Shrunken for 3 s and restores 10% of Max HP per second; he also gains Stealth for 5 s. Once per battle.", levels: ["15% per second", "20%"] },
      { slot: "Passive 3 (★5)", name: "That's How Abilities Work", text: "While in Stealth he restores 100 Energy per second.", levels: ["150", "200"] }
    ]
  }
};

// Tooltip texts. Drafts: please check against the game. Key = word to highlight.
export const KEYWORDS = {
  "Stun": "Target cannot act for the duration.",
  "Stealth": "Unit is hidden from enemy targeting.",
  "Shrink": "Target is shrunken (effect details to be added)."
};
