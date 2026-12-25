// Character sheets from the guild compendium (chapters 6-8) plus ★6 max passives for SSR.
// Names must match ROLES in config.js.
export const CHARACTERS = {
 "Bruno Bucciarati": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Energy Drain",
   "Stealth"
  ],
  "stats": {
   "Attack (Lv. 100)": "27,300",
   "Defense (Lv. 100)": "7,897",
   "HP (Lv. 100)": "284,400",
   "Energy at battle start": "400",
   "Energy regeneration per second": "21",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "Unzip the Zipper",
    "text": "Opens a zipper on the target: 1800% of Attack and an 80% chance to Stun it for 2 s. Removes all buffs from the target.",
    "levels": [
     "Stun 85%, 1900%.",
     "90%, 2000%.",
     "100%, 2200%."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "Zipper Space",
    "text": "Traps the target in a spatial rift: 1800% of Attack and the target is removed from the battlefield for 5 s (cannot be targeted; damage over time still ticks). If it is the last enemy, it is not removed but takes +400% of Attack as extra damage.",
    "levels": [
     "1900%, extra 500%.",
     "2000%, extra 600%.",
     "2200%, extra 700%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Zipper Shuttle",
    "text": "Dashes to the target from up to 8 tiles away, deals 600% of Attack and applies 2 stacks of Effect Res Down (-5% Effect Res per stack, 10 s, up to 10 stacks). Afterwards he appears behind the target. Cooldown 13 s.",
    "levels": [
     "cooldown 11 s, 650%.",
     "cooldown 9 s, 700%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Gone!",
    "text": "+10% Attack and Max HP. At the start of each battle he is Stealthed for 21 s. While Stealthed, basic attacks reduce the target’s Energy by 100.",
    "levels": [
     "+15%, Energy -150.",
     "+20%, Energy -200."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Extended Strike",
    "text": "Basic attack range +1 tile. After every 4 basic attacks, the next basic attack deals an extra 100% of Attack and has a 25% chance to Silence the target for 3 s.",
    "levels": [
     "Silence chance 35%.",
     "45%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Arrivederci!",
    "text": "The Ultimate extends all existing debuffs on the target by 5 s and applies 2 stacks of Damage Amplification (+5% damage taken per stack, 10 s, up to 10 stacks). Only affects debuffs that are already on the target.",
    "levels": [
     "extension 6 s.",
     "8 s."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Deals 0.3% more damage for each debuff stack.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Caesar Zeppeli": {
  "rarity": "SSR",
  "range": "8 (Ranged)",
  "keywords": [
   "Area Damage",
   "Special Attack"
  ],
  "stats": {
   "Attack (Lv. 100)": "21,700",
   "Defense (Lv. 100)": "6,788",
   "HP (Lv. 100)": "245,300",
   "Energy at battle start": "200",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "Bubble Lenses",
    "text": "Basic attacks ricochet up to 5 times and hit other enemies within 2 tiles of the target for 60% of Attack. Casting fires a volley of Hamon bubbles: 200% of Attack to the target and other enemies within 2 tiles. For 3 s the bubbles also deal 100% of Attack per second to special units (Vampires and Zombies) in range. Every enemy hit by the Ultimate gives Caesar 1 stack of Attack Speed Up.",
    "levels": [
     "ricochet 65%, volley 220%, extra vs special units 120%.",
     "70%, 240%, 140%.",
     "80%, 260%, 160%."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "Bubble Cutter Gliding",
    "text": "Basic attacks fire penetrating bubbles that spin like high-speed discs: each deals 180% of Attack to all enemies on its path and has a 50% chance to leave a bubble at the target. Casting recalls all bubbles; each recalled bubble deals 120% of Attack to all enemies on the straight line between Caesar and the target (the damage depends on the bubbles attached to the enemies). Every 2 bubbles recalled give Caesar 1 stack of Attack Speed Up.",
    "levels": [
     "basic attack 190%, bubble chance 60%, recalled bubbles 125%.",
     "200%, 70%, 130%.",
     "220%, 80%, 140%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Bubble Barrier",
    "text": "Encloses enemies in a huge bubble: 400% of Attack and an 80% chance to Immobilize the target for 3 s. Afterwards Caesar gains 2 stacks of Attack Speed Up. Cooldown 20 s.",
    "levels": [
     "cooldown 18 s, 450%, Immobilize 90%.",
     "cooldown 16 s, 500%, 100%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "The Human Spirit",
    "text": "+10% Attack and Max HP. When an ally (not Caesar himself) gives him a buff, he gains 1 stack of Attack Speed Up (at most once every 3 s).",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Hamon Energy",
    "text": "Special Effect: basic attacks deal extra damage equal to 40% of Attack. All attacks against Vampires and Zombies also deal extra damage equal to 2% of the target’s current HP, capped at 100% of his Attack.",
    "levels": [
     "extra 45% of Attack, 3% vs special units.",
     "50%, 4%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "The Zeppeli Spirit",
    "text": "Restores 200 Energy at the start of each battle. For every stack of Attack Speed Up he has, basic attacks have a 5% chance to trigger the Special Effect once.",
    "levels": [
     "250 Energy, 10% per stack.",
     "300 Energy, 15% per stack."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Each stack of Attack Speed Up increases Basic Attack strength by 2%.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Caesar Anthonio Zeppeli"
 },
 "Cioccolata": {
  "rarity": "SSR",
  "range": "4 (Ranged)",
  "keywords": [
   "Area Damage",
   "Mold Infection"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,800",
   "Defense (Lv. 100)": "6,901",
   "HP (Lv. 100)": "259,600",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Unbridled Malice",
    "text": "200% of Attack to all enemies and a 60% base chance to apply 5 stacks of Mold Infection. Enemies with Mold Infection take extra damage equal to 200% of Cioccolata’s Attack. When Cioccolata is defeated, all Mold Infection is removed.",
    "levels": [
     "chance 65%, damage 220%, extra 220%.",
     "70%, 240%, 240%.",
     "80%, 260%, 260%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Spread Mold",
    "text": "Spreads mold spores: 160% of Attack to all enemies within 2 tiles of the target, 2 stacks of Effect Res Down on them, and the duration of their Mold Infection is refreshed. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 200%.",
     "cooldown 10 s, 240%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Mold Infestation",
    "text": "+10% Attack and Max HP. While he is in battle, whenever an enemy is affected by any crowd control, he has a 30% chance to apply 1 stack of Mold Infection to it.",
    "levels": [
     "+15%, 35%.",
     "+20%, 40%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Mold-Ridden Corpse",
    "text": "When an enemy with Mold Infection is defeated, Cioccolata restores 100 Energy and has a 60% chance to apply 1 stack of Mold Infection to other enemies within 2 tiles of it.",
    "levels": [
     "70%.",
     "80%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Despair Reversed",
    "text": "On fatal damage he stitches himself back together with mold: instantly restores 500 Energy and gains Happiness for 5 s. When it ends, Cioccolata leaves the battlefield. Once per battle.",
    "levels": [
     "Happiness 6 s.",
     "8 s."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "While in battle, all enemies with Mold take damage equal to 3% of Attack per second.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Diavolo": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Isolation",
   "Stealth"
  ],
  "stats": {
   "Attack (Lv. 100)": "25,100",
   "Defense (Lv. 100)": "8,964",
   "HP (Lv. 100)": "333,100",
   "Energy at battle start": "500",
   "Energy regeneration per second": "18",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "Time Erasure",
    "text": "Becomes Unselectable for 2 s, teleports behind the target and hits all enemies within 1 tile for 1000% of Attack. Enemies below 50% HP take an extra 600% of Attack.",
    "levels": [
     "1050%.",
     "1100%.",
     "1200%."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "Finished Now",
    "text": "Single-target strike for 1800% of Attack. If the target is Isolated (no allies within 1 tile), it also takes 30% of its missing HP as extra damage, capped at 500% of Diavolo's Attack.",
    "levels": [
     "1900%, 35% of missing HP.",
     "2000%, 40%.",
     "2200%, 50%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Unavoidable Blow",
    "text": "Teleports to the target from up to 8 tiles away, deals 400% of Attack and applies 10 stacks of Grievous Wound (-5% healing received per stack, 10 s). Afterwards he appears behind the target. Cooldown 18 s.",
    "levels": [
     "cooldown 14 s, 450%.",
     "cooldown 10 s, 500%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Mysterious \"Boss\"",
    "text": "+10% Attack and Max HP. At the start of each battle he is Stealthed for 10 s; damage he deals while Stealthed adds 100% of Attack as extra damage.",
    "levels": [
     "+15%, extra 150%.",
     "+20%, extra 200%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Only the Results Remain",
    "text": "Attacks against Isolated enemies ignore 4% of their Defense and restore 50 Energy for Diavolo.",
    "levels": [
     "6% Defense ignored.",
     "8%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Now and Forevermore",
    "text": "When he casts a skill he gains 2 stacks of Damage Res (-5% damage taken per stack, 10 s) and makes the target Isolated for 6 s; during this time the Isolated state cannot be dispelled.",
    "levels": [
     "3 stacks.",
     "4 stacks."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "While in battle, enemies within 1 tile lose 15% Defense.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Ermes": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Shield",
   "Area Damage",
   "Forced Displacement"
  ],
  "stats": {
   "Attack (Lv. 100)": "15,300",
   "Defense (Lv. 100)": "12,900",
   "HP (Lv. 100)": "353,100",
   "Energy at battle start": "600",
   "Energy regeneration per second": "25",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "Hypersonic Harpoon",
    "text": "While Ermes is shielded she takes 20% less damage. On casting she splits her harpoon with a sticker, throws one to an ally and dashes to them. Target: the ally with the lowest HP percentage within 6 tiles. They get a Shield of 1800% of Defense, and there is an 80% chance to Stun all enemies within 1 tile for 4 s.",
    "levels": [
     "Shield 2000%, Stun 85%.",
     "2200%, 90%.",
     "2400%, 100%."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "License for Revenge",
    "text": "While shielded she strikes up to 2 enemies within 1 tile every 2 s for 10% of her current Shield. On casting she duplicates an enemy with a sticker and rips it off: the target and other enemies in a cone up to 5 tiles take 1200% of Defense, are pulled toward her and Stunned for 4 s.",
    "levels": [
     "1400% of Defense.",
     "1600%.",
     "1800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Duplicated Form",
    "text": "Gains a Shield of 600% of Defense for 10 s and 2 stacks of Defense Up. When the Shield expires, Ermes takes 10 damage. Cooldown 14 s; every time she is attacked the cooldown shortens by 0.5 s.",
    "levels": [
     "cooldown 12 s, Shield 700%.",
     "cooldown 10 s, 800%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Smack",
    "text": "+10% Defense and Max HP. Gains a Shield of 400% of Defense at the start of each battle and the first time her HP falls below 50%.",
    "levels": [
     "+15%, Shield 600%.",
     "+20%, 800%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "This Is My Stand Ability",
    "text": "Casting the Ultimate gives 2 stacks of Damage Res. Every enemy hit by the Ultimate gives her a Shield of 100% of Defense for 10 s.",
    "levels": [
     "150% per enemy.",
     "200%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Settle the Score with Fate",
    "text": "Whenever she gains a Shield from skill effects, one ally within 2 tiles gets a Shield worth 50% of the original. If no ally is in range, she gives the copy to herself.",
    "levels": [
     "55%.",
     "60%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "All shielded allies take 8% less damage.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Ermes Costello"
 },
 "F.F.": {
  "rarity": "SSR",
  "range": "8 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Summon",
   "Sustained Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "23,200",
   "Defense (Lv. 100)": "7,628",
   "HP (Lv. 100)": "267,400",
   "Energy at battle start": "800",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Plankton Colony",
    "text": "Spawns a Plankton Colony in front of the target for the rest of the battle. It has 100% of F.F.’s attributes, seeks enemies on its own, prefers F.F.’s target and only uses basic attacks (120% of Attack; they do not trigger the effects of F.F.’s equipped badges). On spawning it hits all enemies within 2 tiles for 200% of Attack and Stuns them for 1 s. If it already exists, its HP is fully restored and it strikes again.",
    "levels": [
     "colony basic attack 130%.",
     "140%.",
     "150%."
    ]
   },
   {
    "slot": "Skill",
    "name": "F.F. Ammo",
    "text": "Fires F.F. bullets: 300% of Attack and applies Micro Plankton. Afterwards F.F. and the colony gain 2 stacks of Attack Speed Up. If the target is affected by Dampness, Micro Plankton deals 60% of Attack per second. Prefers enemies without Micro Plankton. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 350%.",
     "cooldown 10 s, 400%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "F.F.",
    "text": "+10% Attack and Max HP. Whenever Micro Plankton deals damage, it lowers the target’s Attack and Defense by 0.5% and raises F.F.’s and the colony’s by 1% for the rest of the battle (up to 16 times per enemy).",
    "levels": [
     "+15%, up to 20 times.",
     "+20%, 24 times."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Reproduce and Regenerate",
    "text": "The colony’s basic attacks have a 10% chance to deal an extra 150% of Attack and apply Micro Plankton.",
    "levels": [
     "175% (of the colony’s Attack).",
     "200%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "My Soul is Over There",
    "text": "When F.F.’s HP falls below 30% and the colony is still alive, F.F. recalls it and restores 30% of Max HP. When the colony is defeated or recalled, it applies 1 stack of Micro Plankton to all units within 1 tile and gives F.F. 300 Energy.",
    "levels": [
     "35% Max HP.",
     "40%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Attacks against enemies with Micro Plankton ignore 10% of their Defense.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Giorno Giovanna": {
  "rarity": "SSR",
  "range": "3 (Ranged)",
  "keywords": [
   "Single-Target Healing",
   "Energy Restoration",
   "Damage Amplification"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,600",
   "Defense (Lv. 100)": "8,465",
   "HP (Lv. 100)": "300,900",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "Life Creation",
    "text": "Heals the ally with the lowest HP percentage within 6 tiles for 50% of Giorno’s Max HP and grants them Regeneration. Regeneration is a buff that lasts 5 s: when it expires, or when the carrier’s HP drops below 30%, it restores HP equal to 30% of Giorno’s Max HP.",
    "levels": [
     "heal 55%, Regeneration 35% of Giorno’s Max HP.",
     "60%, 40%.",
     "70%, 50%. The Lv. 1 Regeneration value comes from the in-game keyword text."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "Consciousness Rampage",
    "text": "Strikes with Golden Wind and injects excess life energy: 1600% of Attack and a 70% chance to Incapacitate the target for 5 s. An Incapacitated target takes 80% more damage.",
    "levels": [
     "chance 80%, 1700%.",
     "90%, 1800%.",
     "100%, 2000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Tissue Repair",
    "text": "Heals the ally with the lowest HP percentage within 6 tiles for 35% of Giorno’s Max HP and gives them 2 stacks of Healing Up. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 40%.",
     "cooldown 10 s, 45%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Life Energy Detection",
    "text": "+10% Max HP and Attack. Restores 100 Energy to all allies at the start of each battle and 200 Energy to all allies whenever he casts a skill.",
    "levels": [
     "+15%, 150 Energy at battle start.",
     "+20%, 200."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Reflective Shield",
    "text": "When casting a skill, Giorno creates a Shield worth 14% of his Max HP for 5 s. The shielded ally also gains Damage Reflection while the Shield lasts; it ends when the Shield breaks.",
    "levels": [
     "16%.",
     "20%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Golden Growth",
    "text": "Casting the Ultimate restores 200 Energy to the ally with the lowest Energy.",
    "levels": [
     "250.",
     "300."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Casting any Skill grants all allies 1 stack of Attack Up.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Iggy": {
  "rarity": "SSR",
  "range": "2 (Ranged)",
  "keywords": [
   "Mass Shield",
   "Cooperation"
  ],
  "stats": {
   "Attack (Lv. 100)": "5,597",
   "Defense (Lv. 100)": "3,726",
   "HP (Lv. 100)": "112,900",
   "Energy at battle start": "600",
   "Energy regeneration per second": "22",
   "Movement speed": "350"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "The Fool",
    "text": "At the start of each battle Iggy gets a Sand Shield worth 60% of Max HP that absorbs all damage he takes first; if it breaks from excess damage, all his debuffs are removed. Casting summons a sandstorm (2-tile area around Iggy) for 10 s: allies inside get a shield of 100% of his Defense per second and take 20% less ranged damage; enemies inside take 100% of his Defense per second. After casting he regains a Sand Shield of 60% of Max HP.",
    "levels": [
     "Sand Shield 65%, sandstorm shield 120%.",
     "70%, 140%.",
     "80%, 160%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Let Me Handle It!",
    "text": "Hits all enemies in a cone up to 2 tiles for 300% of Defense, with a 60% base chance to apply 2 stacks of Attack Down. Afterwards Iggy gains 2 stacks of Defense Up and restores 20% of the Sand Shield if it is active, otherwise 100% Energy. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 400%, chance 70%.",
     "cooldown 10 s, 500%, 80%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Sand Stand",
    "text": "+10% Attack and Max HP. Basic attacks of allies inside the sandstorm have a 10% chance to deal an extra 200% of Iggy’s Defense to all enemies in the area and Stun them for 0.1 s.",
    "levels": [
     "+15%, 12%.",
     "+20%, 14%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Noble Soul",
    "text": "Iggy has 6% Damage Reduction, 12% while the Sand Shield is active. The sandstorm also applies 2 stacks of Attack Speed Down and Grievous Wound to enemies inside.",
    "levels": [
     "7% / 14%.",
     "8% / 16%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Can't Abandon My Ally!",
    "text": "When an ally’s HP drops below 20%, Iggy encases them in a sand fortress for 5 s. The ally is Incapacitated but regains 10% of Max HP per second and takes 90% less damage. Afterwards a 40 s cooldown.",
    "levels": [
     "cooldown 30 s.",
     "20 s."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "When the sand shield breaks, restores 25% of missing HP.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Jotaro Kujo": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Burst Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "14,841",
   "Defense (Lv. 100)": "5,554",
   "HP (Lv. 100)": "188,648",
   "Energy at battle start": "700",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "You've Angered Me",
    "text": "On entering battle Jotaro gets +5% Basic Attack Strength and 20% Damage Reduction. Casting puts him in an Enhanced state: his next 5 basic attacks become consecutive cone combos that hit all enemies in a 2-tile cone 3 times for 120% of Attack per hit. Each hit counts as its own basic attack. Cannot be cast while already Enhanced.",
    "levels": [
     "130% per hit.",
     "140%.",
     "150%."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "Time Stop",
    "text": "If the target is out of range he dashes to it first. Casting inflicts Time Stop on all other units for 3 s. He dashes to the enemy with the highest Attack within 3 tiles and lands 12 instant hits of 200% of Attack each; the last hit adds 40% of the target’s missing HP as damage (capped at 600% of his Attack). Each hit counts as its own basic attack.",
    "levels": [
     "210% per hit, cap 650%.",
     "220%, 700%.",
     "240%, 800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Ora Ora Ora",
    "text": "Strikes all enemies in a 1-tile cone toward the target with 3 rapid hits of 150% of Attack, split evenly among the enemies in range. Each hit has a 40% base chance to Stun the target for 2 s and a 40% base chance to apply 1 stack of Defense Down. Each hit counts as a basic attack. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 175% per hit, Defense Down 45%.",
     "cooldown 10 s, 200%, 50%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Punish Evil",
    "text": "+10% Attack and Max HP. When his HP falls below 50% he gains Punish Evil for 5 s (cooldown 60 s). Punish Evil is a buff: +20% Crit Rate, Damage Reduction and Effect Resistance, and 10% of Max HP restored per second.",
    "levels": [
     "+15%, cooldown 45 s.",
     "+20%, 30 s. The Punish Evil effect comes from the in-game keyword text."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Settled Debt",
    "text": "Gains 1 Retribution stack whenever he is attacked. When he casts the Ultimate he instantly gets a Shield of 300% of Attack plus 30% of Attack per stack, and +5% Attack per stack, both for 5 s. Then the stacks reset.",
    "levels": [
     "Shield 300% + 35% per stack, Attack +6% per stack.",
     "300% + 40%, +8%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "You're Not Running Away",
    "text": "Every basic attack that hits an enemy makes later basic attacks against that target deal extra damage of 1% of Attack, stacking up to 30 times (cap 30% of Attack).",
    "levels": [
     "up to 35 stacks.",
     "40."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Casting Skills grants 20% damage reduction for 3 s.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Koichi": {
  "rarity": "SSR",
  "range": "4 (Ranged)",
  "keywords": [
   "Area Damage",
   "Special Attack",
   "Debuff"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,400",
   "Defense (Lv. 100)": "7,010",
   "HP (Lv. 100)": "263,900",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Smack",
    "text": "Applies Onomatopoeia to the ally in front at deployment; if there is none or that ally is defeated, it goes to the ally with the highest Attack instead. Onomatopoeia is a buff: it reduces the carrier’s damage taken by 12% and deals 280% of Koichi’s Attack per second to all enemies within 2 tiles for 10 s. When it ends, it deals 560% of his Attack to all enemies in that area and Immobilizes them for 3 s.",
    "levels": [
     "Onomatopoeia damage 290% of Attack per second, final hit 580%.",
     "300%, 600%.",
     "320%, 640%. The Lv. 1 values come from the in-game keyword text of Onomatopoeia."
    ]
   },
   {
    "slot": "Skill",
    "name": "Onomatopoeia",
    "text": "400% of Attack to all enemies within 2 tiles of the target and places one “Smack” sound word within 2 tiles. Enemies entering the 2-tile area around Smack are Immobilized for 3 s, then Smack expires. It is placed toward the enemy closest to Koichi. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 500%.",
     "cooldown 10 s, 600%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "I Won't Forgive You!",
    "text": "+10% Attack and Max HP. Special Attack: basic attacks of allies carrying Onomatopoeia have a 50% chance to deal extra damage equal to 120% of Koichi’s Attack to all enemies within 1 tile.",
    "levels": [
     "+15%, chance 55%, extra 140%.",
     "+20%, 60%, 160%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Reverb ACT 2",
    "text": "The Ultimate gives the target ally 2 stacks of Attack Speed Up. When an ally carrying Onomatopoeia is defeated, it triggers at once for 580% of Koichi’s Attack to all enemies within 2 tiles.",
    "levels": [
     "600%.",
     "640%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Body-Penetrating Sound",
    "text": "When Onomatopoeia deals damage, it has a 10% base chance to apply 1 stack of Attack Down and Spirit Influence to the target.",
    "levels": [
     "20%.",
     "30%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Basic Attacks have a 10% chance to inflict Spirit Influence.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Koichi Hirose"
 },
 "Avdol": {
  "rarity": "SSR",
  "range": "6 (Ranged)",
  "keywords": [
   "Area Damage",
   "Burst Damage",
   "Burn"
  ],
  "stats": {
   "Attack (Lv. 100)": "25,000",
   "Defense (Lv. 100)": "7,491",
   "HP (Lv. 100)": "290,700",
   "Energy at battle start": "600",
   "Energy regeneration per second": "12",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Crossfire Hurricane Special",
    "text": "After casting, Avdol is Enhanced: his next 5 basic attacks are massive fire ankhs that deal 500% of Attack plus 250% of Attack splash damage to other enemies within 1 tile of the target. Enhanced basic attacks generate no Energy.",
    "levels": [
     "530% / 265%.",
     "560% / 280%.",
     "600% / 300%."
    ]
   },
   {
    "slot": "Skill",
    "name": "In the Beginning, There Was Fire",
    "text": "Ignites enemies: 100% of Attack to all enemies and 1 stack of Burn. The target takes extra damage of 20% of Avdol’s Attack per Burn stack. Casting restores 30 Energy for every burning enemy. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 120%, 30% per stack.",
     "cooldown 10 s, 140%, 40%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Magician's Red",
    "text": "+10% Attack and Max HP. While he is in battle, all enemies take 10% more Burn damage.",
    "levels": [
     "+15%, Burn bonus 15%.",
     "+20%, 20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Red Bind",
    "text": "Enhanced basic attacks have a 30% chance to Immobilize the target for 1 s and apply 1 stack of Burn.",
    "levels": [
     "35%.",
     "40%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Lifeform Detector",
    "text": "Enhanced basic attacks splash 1 tile further. After casting the Ultimate, Avdol summons lifeform detectors and gains 2 stacks of Damage Up and 1 stack of AoE Damage Up.",
    "levels": [
     "3 Damage Up stacks.",
     "4."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Casting the Ultimate makes all attacks within 5 s deal 10% more damage.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Mohammed Avdol"
 },
 "Kakyoin Noriaki": {
  "rarity": "SSR",
  "range": "8 (Ranged)",
  "keywords": [
   "Crowd Control",
   "Pursuit"
  ],
  "stats": {
   "Attack (Lv. 100)": "–",
   "Defense (Lv. 100)": "–",
   "HP (Lv. 100)": "–",
   "Energy at battle start": "800",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Hierophant's Barrier",
    "text": "Deploys a barrier with a 2-tile radius centered on the target for 10 s. While it is active Kakyoin is Enhanced: his basic attacks deal 240% of Attack, and all enemies inside take 20% more damage from basic attacks. Whenever an enemy inside moves, repositions or is forcibly displaced, the barrier triggers: 200% of Kakyoin’s Attack and a 2 s Stun (once per 5 s per enemy). Attacks triggered by the barrier count as his basic attacks.",
    "levels": [
     "Enhanced basic attack 280%.",
     "320%.",
     "360%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Emerald Splash",
    "text": "Every critical hit generates 1 Emerald (up to 6 stored). Casting deals 400% of Attack to the target and fires all stored Emeralds at it, each adding 50% of Attack. While the barrier is active he gains 1 Emerald every 2 s. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, first strike 450%.",
     "cooldown 10 s, 500%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Hierophant Green",
    "text": "+10% Attack and Max HP. When the ally with the highest Attack (not Kakyoin) makes a basic attack, he has a 10% chance for a follow-up attack of 40% of his Attack on the same target. While the barrier is active: 20% chance and 80% of Attack.",
    "levels": [
     "+15%, 12% (24% in the barrier).",
     "+20%, 14% (28%)."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Full Insight",
    "text": "When the barrier is deployed, all enemies in range get Hierophant’s Mark; enemies entering later get it too (cannot be re-marked). His attacks against Marked enemies ignore 4% of their Defense.",
    "levels": [
     "6%.",
     "8%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Shattered Illusion",
    "text": "When Hierophant’s Mark expires, it deals damage equal to 6% of the total damage the target took while marked.",
    "levels": [
     "8%.",
     "10%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Each Emerald carried increases Crit Rate by 1%.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Noriaki Kakyoin"
 },
 "Prosciutto": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Senility",
   "Execution"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,700",
   "Defense (Lv. 100)": "7,163",
   "HP (Lv. 100)": "286,000",
   "Energy at battle start": "800",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Thankful Death",
    "text": "For 5 s deals 140% of Attack per second to all enemies; every 0.5 s each enemy has a 60% chance to get 1 stack of Senility. All Senility stacks are removed when Prosciutto is defeated.",
    "levels": [
     "Senility chance 65%, 160% per second.",
     "70%, 180%.",
     "80%, 200%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Accelerated Aging",
    "text": "Thankful Death touches one enemy: 300% of Attack, 3 stacks of Senility, and 1 buff is removed from the target. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 350%.",
     "cooldown 10 s, 400%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "I'll Kill Him!",
    "text": "+10% Attack and Max HP. Applies 1 stack of Senility to all enemies at the start of each battle.",
    "levels": [
     "+15%, 2 stacks.",
     "+20%, 3 stacks."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Prosciutto's Resolve",
    "text": "When he attacks an enemy with at least 1 stack of Senility and its HP is below 30% of his Attack, he executes it.",
    "levels": [
     "threshold 35% of his Attack per Senility stack.",
     "40%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Victory Is in Your Hands",
    "text": "Senility lasts 3 s longer after Prosciutto is defeated (the countdown starts at his defeat).",
    "levels": [
     "4 s.",
     "5 s."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "All attacks deal 6% more damage to enemies with Senility.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Young Joseph": {
  "rarity": "SSR",
  "range": "8 (Ranged)",
  "keywords": [
   "Area Damage",
   "Burst Damage",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "–",
   "Defense (Lv. 100)": "–",
   "HP (Lv. 100)": "–",
   "Energy at battle start": "–",
   "Energy regeneration per second": "–",
   "Movement speed": "–"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Clacker Volley",
    "text": "Joseph hurls Hamon clackers at the target: 10 strikes, and all enemies within 1 tile of the target are suppressed for 2 s. Each strike deals 200% of Attack to 2 random enemies within skill range. If the main target is below 50% HP or Isolated, all strikes hit it, and after the last strike it takes an extra 400% of Attack and is knocked back 2 tiles. Once his Energy is full, every additional 100 Energy he gains gives 1 stack of Energy Overload.",
    "levels": [
     "220% per strike, extra damage 450%.",
     "240%, 500%; starts each battle with 5 stacks of Energy Overload.",
     "260%, 600%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Iron-Ball Crossbow",
    "text": "Deals 200% of Attack to the target and Immobilizes and Disarms it for 1 s. If enemies are within 2 tiles, Joseph retreats to a safe spot 2 tiles from the nearest enemy. If the target is below 50% HP or Isolated: extra 100% of Attack and Silence for 2 s. Cooldown 12 s.",
    "levels": [
     "cooldown 11 s, 250%.",
     "cooldown 10 s, 300%; the hit also reduces the target’s Energy by 300."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Hotfoot it",
    "text": "+10% Attack and Max HP. Starts each battle with 200 Energy and 5 stacks of Energy Overload. When his HP falls below 50%, he becomes Unselectable for 1 s, retreats to a safe spot 2 tiles from the nearest enemy, restores 200 Energy and heals 20% of Max HP. Cooldown 14 s.",
    "levels": [
     "+15%, cooldown 12 s.",
     "+20%, cooldown 10 s; Energy Overload now needs only 500 Energy to trigger."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Hamon Energy",
    "text": "When a skill hits, removes 50% of the target’s Shield and deals the removed amount as damage to all enemies within 1 tile of the target. Special Effect: basic attacks deal extra damage equal to 40% of Attack. Attacks against Vampires and Zombies deal extra damage equal to 2% of the target’s current HP, capped at 100% of Attack.",
    "levels": [
     "extra damage 45% of Attack; against Vampires and Zombies 3% of current HP.",
     "50%; 4%. Whenever a unit’s Shield is stripped, it receives 50% less Shield for 3 s."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Clacker Boomerang",
    "text": "The clackers from the Ultimate stay at the target location and are recalled automatically after 3 s. On recall they hit all enemies within 1 tile for 200% of Attack plus 50% of the target’s missing HP and Stun them for 2 s. The missing-HP part is capped at 600% of Joseph’s Attack. Casting the next Ultimate recalls the previous clackers at once.",
    "levels": [
     "base damage 300%.",
     "400%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Deals 8% more damage to crowd-controlled or isolated enemies.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Joseph Joestar (Young)"
 },
 "Akira": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Energy Drain"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,100",
   "Defense (Lv. 100)": "6,746",
   "HP (Lv. 100)": "249,000",
   "Energy at battle start": "400",
   "Energy regeneration per second": "32",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Chili Pepper",
    "text": "At the start of each battle Akira places an invulnerable battery at his position that holds up to 20 stacks of Electricity, and he starts with 5 stacks himself. He loses 1 stack every 5 s in combat. When his stacks run out and the battery still has stacks, he retreats to the battery and regains 5 stacks. Casting deals 1200%–1800% of Attack: the lower the target’s Energy, the higher the damage.",
    "levels": [
     "1300%–2000%.",
     "1400%–2200%.",
     "1500%–2400%. How the damage scales between the minimum and the maximum with the target’s Energy is not known and hard to test."
    ]
   },
   {
    "slot": "Skill",
    "name": "Kill You Nice and Easy",
    "text": "Chili Pepper dashes to the target from up to 4 tiles away and deals 340% of Attack; every Electricity stack adds 20% of Attack. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 380%, 30% per stack.",
     "cooldown 10 s, 420%, 40% per stack."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Powered by Electricity",
    "text": "+10% Attack and Max HP. Special Effect: basic attacks reduce the target’s Energy by 40 and deal extra damage of 10% of Attack.",
    "levels": [
     "+15%, Energy -60, extra 15%.",
     "+20%, Energy -80, extra 20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Charge with Electricity",
    "text": "Whenever Akira gains 1 stack of Electricity he restores 5% of Max HP.",
    "levels": [
     "7.5%.",
     "10%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Revive",
    "text": "On fatal damage, if the battery still has Electricity stacks, Akira is not defeated but returns to the battery and absorbs all its remaining stacks (this uses them up). Afterwards Chili Pepper is enhanced for 6 s and its maximum Electricity stacks are raised to 10. Cannot trigger when the battery has no stacks.",
    "levels": [
     "8 s.",
     "10 s."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Each Electricity stack increases Crit Boost by 500.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true,
  "fullName": "Akira Otoishi"
 },
 "Captain Dragon": {
  "rarity": "SR",
  "range": "4 (Ranged)",
  "keywords": [
   "Area Damage",
   "Burst Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,100",
   "Defense (Lv. 100)": "6,468",
   "HP (Lv. 100)": "242,300",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Dark Blue Moon",
    "text": "Creates a vortex and channels for 4 s: 160% of Attack per second to all enemies within 3 tiles of the target, applying 1 stack of Barnacle to them. He cannot use basic attacks while channeling, and any crowd control interrupts the skill.",
    "levels": [
     "200% per second.",
     "240%.",
     "280%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Power Absorption",
    "text": "Implants Barnacles on the target: 2 stacks of Barnacle. If the target already has Barnacle, it also takes 300% of Attack and Captain Dragon restores 100 Energy. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 340%.",
     "cooldown 10 s, 380%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Water Is My Home Turf",
    "text": "+10% Attack and Max HP. While he is in battle, all allies get +6% Debuff Proficiency.",
    "levels": [
     "+15%, 8%.",
     "+20%, 10%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Breeding Barnacles",
    "text": "Every second of the Ultimate he has a 25% chance to apply 1 stack of Barnacle to one random enemy in range.",
    "levels": [
     "35%.",
     "45%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Slice Through Water",
    "text": "Every 2 s of the Ultimate he deals an extra 40% of Attack to all enemies in range.",
    "levels": [
     "80%.",
     "120%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Chaka": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Self Buff",
   "Confusion"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,300",
   "Defense (Lv. 100)": "6,664",
   "HP (Lv. 100)": "256,800",
   "Energy at battle start": "200",
   "Energy regeneration per second": "25",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Master of the Sword",
    "text": "Chaka gains Anubis’ combat memories: 5 stacks of Attack Up and of Attack Speed Up at once. For the next 5 s, each time he assists in defeating an enemy he gains 1 more stack of each. An assist counts if the target is defeated within 3 s after a character deals damage.",
    "levels": [
     "6 stacks.",
     "7.",
     "8."
    ]
   },
   {
    "slot": "Skill",
    "name": "Cleave You in two!",
    "text": "A powerful slash: 400% of Attack to the target and 200% of Attack to other enemies in a cone up to 4 tiles. Afterwards all affected enemies get 2 stacks of Defense Down. Every basic attack that hits shortens the cooldown by 1 s. Cooldown 18 s.",
    "levels": [
     "cooldown 16 s, 450%, cone 225%.",
     "cooldown 14 s, 500%, cone 250%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Anubis",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Cleave in Two",
    "text": "His attacks have a 50% chance to ignore 10% of the target’s Defense.",
    "levels": [
     "15%.",
     "20%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Demon Blade",
    "text": "If Chaka is defeated after having used his Ultimate, the enemy who defeated him is Confused for 3 s and gets +30% Attack and Attack Speed during that time.",
    "levels": [
     "4 s.",
     "5 s."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Formaggio": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Forced Displacement",
   "Stealth"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,800",
   "Defense (Lv. 100)": "6,847",
   "HP (Lv. 100)": "252,800",
   "Energy at battle start": "400",
   "Energy regeneration per second": "21",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Way of Assassination",
    "text": "Throws a shrunken car: 600% of Attack to all enemies within 1 tile of the target and an 80% chance to Stun them for 4 s. Afterwards all enemies except the primary target are knocked back 2 tiles from it.",
    "levels": [
     "Stun 85%, 700%.",
     "90%, 800%.",
     "100%, 1000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Kill Every One of You",
    "text": "Tiny Feet strikes the target: 200% of Attack and an 80% chance to Shrink it for 3 s. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 250%, 85%.",
     "cooldown 10 s, 300%, 90%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "It Can't Be Helped",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Assassination Is What We're Good At",
    "text": "When HP falls below 30%, he becomes Shrunken for 3 s and restores 10% of Max HP per second; he also gains Stealth for 5 s. Once per battle.",
    "levels": [
     "15% per second.",
     "20%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "That's How Abilities Work",
    "text": "While in Stealth he restores 100 Energy per second.",
    "levels": [
     "150.",
     "200."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Ghiacco": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Counter Ranged Attack",
   "Chill",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "11,700",
   "Defense (Lv. 100)": "10,700",
   "HP (Lv. 100)": "314,200",
   "Energy at battle start": "400",
   "Energy regeneration per second": "25",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "White Ice Gently Weeps",
    "text": "Freezes moisture into ice crystals around him. For 10 s allies within 2 tiles take 20% less ranged damage and, when attacked, deal retaliation damage of 400% of Ghiaccio’s Defense to the attacker; they also get 3 stacks of Block Up. When an ally leaves the area, the ranged resistance and retaliation persist for 1 more second.",
    "levels": [
     "ranged resistance 25%, retaliation 450%.",
     "30%, 500%.",
     "35%, 600%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Ultra-Low Temperature",
    "text": "Freezes enemies in ice: 400% of Defense to enemies within 1 tile in a cone toward his target, with a 60% chance to Chill them. Afterwards Chilled enemies in the area get 1 stack of Attack Down. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 500%, 70%.",
     "cooldown 10 s, 600%, 80%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Frost Armor",
    "text": "+10% Max HP and Defense. Takes 10% less damage from ranged units. If the attacker’s Attack is lower than his Defense, he takes 40% less damage.",
    "levels": [
     "+15%; threshold 120% of his Defense.",
     "+20%; 140%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Freezing Air",
    "text": "Every second Ghiaccio has a 20% chance to Chill enemies within 2 tiles.",
    "levels": [
     "25%.",
     "30%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Frozen World",
    "text": "When dealing damage he has a 10% chance to Freeze the target for 2 s, 30% against Chilled targets. Triggers once per 5 s per enemy.",
    "levels": [
     "20% / 40%.",
     "30% / 50%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Ghiaccio"
 },
 "Mista": {
  "rarity": "SSR",
  "range": "8 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Crit Boost"
  ],
  "stats": {
   "Attack (Lv. 100)": "22,000",
   "Defense (Lv. 100)": "7,140",
   "HP (Lv. 100)": "247,500",
   "Energy at battle start": "600",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate (variant 1)",
    "name": "Direct Hit!",
    "text": "Fires at the target for 1200% of Attack, ignoring 6% of its Defense.",
    "levels": [
     "1300%, 8%.",
     "1400%, 10%.",
     "1500%, 12%."
    ]
   },
   {
    "slot": "Ultimate (variant 2, from S1)",
    "name": "Cut Through the Darkness",
    "text": "Locks on and fires 6 consecutive shots of 200% of Attack each at random enemies within 6 tiles. Each enemy defeated by this skill restores 30 Energy. Prefers targets that were not shot yet; once all were shot, targets are random.",
    "levels": [
     "240% per shot, 40 Energy.",
     "280%, 50.",
     "320%, 60."
    ]
   },
   {
    "slot": "Skill",
    "name": "Assassination Commences",
    "text": "140% of Attack to the nearest enemy within 2 tiles, then he moves 2 tiles away from it. Cooldown 21 s.",
    "levels": [
     "cooldown 17 s, 180%.",
     "cooldown 12 s, 220%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Quiet Concentration",
    "text": "+10% Attack and Max HP. After standing still for 10 s he gains 1 stack of Attack Up every 5 s.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Aim at Target",
    "text": "Critical hits have a 25% chance to ignore 4% of the target’s Defense and generate 10 Energy.",
    "levels": [
     "35%, 6%.",
     "45%, 8%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Tetraphobia",
    "text": "On dealing damage Mista has a 25% chance to apply 1 stack of Marked Target. Every fourth attack of his has its hit rate reduced by 10%.",
    "levels": [
     "35%.",
     "45%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Ultimate deals additional damage equal to 20% of the target's missing HP, capped at 400% of Attack.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true,
  "fullName": "Guido Mista"
 },
 "Hol Horse": {
  "rarity": "SR",
  "range": "8 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Percentage Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "26,600",
   "Defense (Lv. 100)": "7,555",
   "HP (Lv. 100)": "260,500",
   "Energy at battle start": "0",
   "Energy regeneration per second": "20",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "The Emperor",
    "text": "Bends bullet trajectories to snipe: fires 10 consecutive shots within 5 s, each 300% of Attack to the first enemy on the line. Every stack of Attack Speed Up adds one more shot. He cannot use basic attacks while channeling, and crowd control interrupts the skill. The shots count as basic attacks and are affected by Basic Attack Strength.",
    "levels": [
     "340% per shot.",
     "380%.",
     "420%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Gun Slinger",
    "text": "Fires at an enemy: 200% of Attack and an Attack Mark on the target. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 250%.",
     "cooldown 11 s, 300%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Mightier Than Sword",
    "text": "+10% Attack and Max HP. Casting a skill gives 3 stacks of Attack Speed Up.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Stand Bullet",
    "text": "His attacks ignore 4% of the target’s Defense, and 8% against enemies with an Attack Mark.",
    "levels": [
     "5% / 10%.",
     "6% / 12%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Suppressive Fire",
    "text": "A critical hit on an enemy with an Attack Mark has a 25% chance to count one hit for the Attack Mark and restore 30 Energy.",
    "levels": [
     "35%.",
     "45%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Johngalli A.": {
  "rarity": "SR",
  "range": "10 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Snipe"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,500",
   "Defense (Lv. 100)": "6,601",
   "HP (Lv. 100)": "234,700",
   "Energy at battle start": "0",
   "Energy regeneration per second": "25",
   "Movement speed": "200"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Targeting His Heart",
    "text": "Channels for 3 s, then fires a devastating shot for 1600% of Attack. No basic attacks while channeling; crowd control interrupts. If the target is defeated during the channel, the skill is interrupted and 50% of the consumed Energy is returned.",
    "levels": [
     "1700%.",
     "1800%.",
     "2000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Manhattan Transfer",
    "text": "Deploys Downtown Transfer on the farthest enemy within 10 tiles and enhances his next basic attack to deal 300% of Attack. Cooldown 14 s.",
    "levels": [
     "cooldown 13 s, 340%.",
     "cooldown 12 s, 380%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Elite Sniper",
    "text": "+10% Attack and Max HP. Every 3 basic attacks enhance the next one to deal 300% of Attack; against enemies within 1 tile of Manhattan Transfer only 2 are needed.",
    "levels": [
     "+15%, enhanced attack 340%.",
     "+20%, 380%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Read the Airflow",
    "text": "Attacking enemies within 1 tile of Manhattan Transfer gives +6% Crit Rate and ignores the target’s Stealth; if the attack hits, the target’s Stealth is dispelled.",
    "levels": [
     "8%.",
     "10%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Swift Reload",
    "text": "Shortens the Ultimate’s channel time. The supplied text says “to 0.5 s”, but we assume it means “by 0.5 s”, because the Ultimate channels for 3 s. [Assumption]",
    "levels": [
     "1 s (assumed: by 1 s).",
     "1.5 s (assumed: by 1.5 s)."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Keicho": {
  "rarity": "SR",
  "range": "8 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Summon",
   "Burn"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,700",
   "Defense (Lv. 100)": "6,552",
   "HP (Lv. 100)": "229,500",
   "Energy at battle start": "500",
   "Energy regeneration per second": "12",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Worse Company",
    "text": "Commands the Worse Company squad to open fire: 200% of Attack, then summons 1 tank for 10 s. The tank has 80% of Keicho’s attributes at summoning time, seeks enemies on its own and only uses basic attacks (100% of Attack). Damage from tanks does not trigger Keicho’s additional skill effects (such as accessory skills).",
    "levels": [
     "240%.",
     "280%.",
     "320%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Apache Helicopter",
    "text": "Summons 1 Apache Helicopter for 15 s. It seeks enemies on its own, its attacks apply 1 stack of Burn, it has 50% of Keicho’s attributes and only uses basic attacks (50% of Attack). Its damage does not trigger Keicho’s additional skills (such as badge skills). Cooldown 15 s.",
    "levels": [
     "cooldown 13 s.",
     "cooldown 11 s."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Beautiful Geometrical Formation",
    "text": "+10% Attack and Max HP. +1% Attack for each ally on the battlefield.",
    "levels": [
     "+15%, 1.5% per ally.",
     "+20%, 2%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Combat Position",
    "text": "Casting a skill gives 1 stack of Attack Up and of Attack Speed Up to himself and all summoned allies.",
    "levels": [
     "2 stacks.",
     "3."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Unbreakable Iron Wall",
    "text": "Every summoned Worse Company unit gets a Shield of 100% of Keicho’s Attack for 5 s.",
    "levels": [
     "150%.",
     "200%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Keicho Nijimura"
 },
 "Kenzou": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Crit Boost",
   "Damage Amplification",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "16,900",
   "Defense (Lv. 100)": "7,539",
   "HP (Lv. 100)": "266,700",
   "Energy at battle start": "400",
   "Energy regeneration per second": "19",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Assassination Feng Shui",
    "text": "Kenzou finds the target’s Unlucky Spot with Drake’s Dream: applies Unlucky Spot and 5 stacks of Crit Res Down. Unlucky Spot is a debuff that reduces the target’s Crit Res by 3,750 for 10 s.",
    "levels": [
     "Crit Res penalty of Unlucky Spot 4,000.",
     "4,250.",
     "4,500. The Lv. 1 value comes from the in-game keyword text."
    ]
   },
   {
    "slot": "Skill",
    "name": "Drowning Hand",
    "text": "Hand strike: 150% of Attack and an 80% chance to Silence the target for 3 s. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 200%, 90%.",
     "cooldown 10 s, 250%, 100%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "The Direction of Safety",
    "text": "+10% Attack and Max HP. While he is in battle, all allies get +6% Crit Rate.",
    "levels": [
     "+15%, 8%.",
     "+20%, 10%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "The Direction of Worst Luck",
    "text": "Casting the Ultimate reduces the target’s Crit Res Rate by 4%.",
    "levels": [
     "6%.",
     "8%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Feng Shui Mastery",
    "text": "When HP falls below 30% he finds his own lucky spot and restores 10% of Max HP per second for 3 s. Once per battle.",
    "levels": [
     "4 s.",
     "5 s."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Lang Rangler": {
  "rarity": "SR",
  "range": "6 (Ranged)",
  "keywords": [
   "Ranged Damage Boost",
   "Energy Drain",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "17,400",
   "Defense (Lv. 100)": "7,378",
   "HP (Lv. 100)": "260,700",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Zero-Gravity Zone",
    "text": "Spits at an enemy and creates a zero-gravity zone (1 tile around the target) for 10 s. Enemies inside take 30% more damage from ranged attacks. Enemies that stay in the zone for more than 3 s are Stunned for 2 s.",
    "levels": [
     "35%.",
     "40%.",
     "45%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Components Launch",
    "text": "Launches components at the closest enemy: 200% of Attack, then he moves 2 tiles away from it. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 250%.",
     "cooldown 10 s, 300%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Jumpin' Jack Spark",
    "text": "+10% Attack and Max HP. On entering battle and when casting the Ultimate, all allies get 2 stacks of Attack Speed Up.",
    "levels": [
     "+15%, 3 stacks.",
     "+20%, 4."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Expanding Zone",
    "text": "The zone grows by 1 tile after 4 s.",
    "levels": [
     "after 3 s.",
     "after 2 s."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Vacuum Suffocation",
    "text": "Unshielded enemies in the zone lose 30 Energy per second. When hit by ranged attacks they take extra damage of 20% of the attacker’s Attack.",
    "levels": [
     "40 Energy, 25%.",
     "50, 30%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Leona Abbachio": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Shield",
   "Defense Up"
  ],
  "stats": {
   "Attack (Lv. 100)": "11,800",
   "Defense (Lv. 100)": "10,600",
   "HP (Lv. 100)": "311,700",
   "Energy at battle start": "0",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Replay",
    "text": "Moody Jazz re-enacts Abbacchio’s attack. The enemy currently attacking Abbacchio is forced to retarget Moody Jazz. Moody Jazz has 100% of Abbacchio’s attributes and expires after 5 s or after taking 6 attacks. On expiry Abbacchio gets a Shield of 1600% of Defense for 10 s.",
    "levels": [
     "1700%.",
     "1800%.",
     "2000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Pride and Honor",
    "text": "Abbacchio blocks: Shield of 600% of Defense for 5 s, then 2 stacks of Block Up. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 800%.",
     "cooldown 10 s, 1000%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Pure Sense of Justice",
    "text": "+10% Defense and Max HP. All allies get 1 stack of Defense Up at the start of each battle.",
    "levels": [
     "+15%, 2 stacks.",
     "+20%, 3."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Abbacchio's Determination",
    "text": "When attacked he has a 6% chance to gain 1 stack of Defense Up.",
    "levels": [
     "12%.",
     "18%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Will to Uncover the Truth",
    "text": "When HP falls below 30% he immediately gets a Shield of 1000% of Defense for 5 s. Once per battle.",
    "levels": [
     "1500%.",
     "2000%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Leone Abbacchio"
 },
 "Lisa Lisa": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Crowd Control",
   "Energy Restoration",
   "Forced Displacement"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,500",
   "Defense (Lv. 100)": "6,108",
   "HP (Lv. 100)": "250,500",
   "Energy at battle start": "300",
   "Energy regeneration per second": "22",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Hamon Punishment",
    "text": "Charges in a straight line toward the farthest enemy within 4 tiles and drags all enemies within 2 tiles along the path to the end point: 600% of Attack and an 80% chance to Stun them for 4 s.",
    "levels": [
     "Stun 85%, 700%.",
     "90%, 800%.",
     "100%, 1000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Snake Muffler",
    "text": "Leaps with her Snake Muffler: Unselectable for 2 s and a Shield of 250% of her Attack for 3 s. Afterwards she appears behind her target. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, Shield 300%.",
     "cooldown 10 s, 350%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Hamon Coach",
    "text": "+10% Attack and Max HP. At battle start and when casting a skill she restores 100 Energy to the ally with the highest Attack.",
    "levels": [
     "+15%, 150 Energy.",
     "+20%, 200."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Hamon Energy",
    "text": "+10% Shield and healing bonuses. Attacks against Vampires and Zombies deal extra damage equal to 1% of the target’s current HP, capped at 300% of her Attack.",
    "levels": [
     "+15%, 1.5%.",
     "+20%, 2%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Hamon Shield",
    "text": "Basic attacks have a 35% chance to create a Shield of 200% of Attack for 5 s.",
    "levels": [
     "250%.",
     "300%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "While in battle, all allies within 2 tiles restore 30 Energy/s.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true
 },
 "Mario Zucchero": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,600",
   "Defense (Lv. 100)": "6,896",
   "HP (Lv. 100)": "254,700",
   "Energy at battle start": "400",
   "Energy regeneration per second": "22",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Tender Machine",
    "text": "Pierces the target with a rapier: 1000% of Attack, immediately breaks its Shield and an 80% chance to Deflate it for 5 s.",
    "levels": [
     "85%, 1100%.",
     "90%, 1200%.",
     "100%, 1300%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Rapier Jab",
    "text": "Jabs the target for 560% of Attack and removes 1 buff from it. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 600%.",
     "cooldown 10 s, 640%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Lurk",
    "text": "+10% Attack and Max HP. Starts each battle in Stealth for 5 s.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Ambush",
    "text": "Damage he deals while in Stealth adds 10% of Attack as extra damage.",
    "levels": [
     "15%.",
     "20%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Series Thrusts",
    "text": "Attacks against Deflated enemies have a 40% chance to extend the Deflation by 2 s (at most once every 2 s).",
    "levels": [
     "50%.",
     "60%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Melone": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Self Growth"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,900",
   "Defense (Lv. 100)": "6,796",
   "HP (Lv. 100)": "250,900",
   "Energy at battle start": "400",
   "Energy regeneration per second": "25",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Remote Operation",
    "text": "Melone does not appear on the battlefield; he summons Babyhead and controls it remotely for the whole battle. Babyhead has 100% of Melone’s attributes and seeks targets on its own. If Babyhead is defeated, Melone can recast the skill to summon it again. While Babyhead is on the battlefield, casting grants it 2 stacks of Growth. If no other ally is on the battlefield, Melone flees once Babyhead is defeated.",
    "levels": [
     "3 stacks.",
     "4.",
     "5."
    ]
   },
   {
    "slot": "Skill",
    "name": "Remove the Throat",
    "text": "Babyhead dissolves into fragments and is Unselectable for 1 s. Afterwards it disintegrates the target’s throat: 500% of Attack, immediately breaks the Shield and a 60% chance to Silence it for 3 s. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 550%, 70%.",
     "cooldown 10 s, 600%, 80%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Rearrange and Reconstitute",
    "text": "+10% Attack and Max HP for Babyhead. At battle start Babyhead is in Stealth for 5 s.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Time to Grow Up",
    "text": "Babyhead gains 1 stack of Growth every 5 s in combat, and 2 stacks when it assists in defeating an enemy (assist: target defeated within 3 s after a character deals damage).",
    "levels": [
     "every 4 s.",
     "every 3 s."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Rearrange and Blend",
    "text": "When Babyhead’s HP falls below 10% it enters Stealth for 5 s. Once per summon.",
    "levels": [
     "15%.",
     "20%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Ndoul": {
  "rarity": "SR",
  "range": "8 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Reveal Stealth"
  ],
  "stats": {
   "Attack (Lv. 100)": "20,300",
   "Defense (Lv. 100)": "6,695",
   "HP (Lv. 100)": "247,100",
   "Energy at battle start": "400",
   "Energy regeneration per second": "22",
   "Movement speed": "200"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "God of Earth",
    "text": "Geb approaches the target: 800% of Attack per second to 1 random enemy within 2 tiles of the target, with a 60% chance to Stun it for 2 s. Lasts 3 s. Geb cannot use basic attacks while channeling; crowd control interrupts the skill.",
    "levels": [
     "Stun 65%, 850% per hit.",
     "70%, 900%.",
     "80%, 1000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Water Assassination",
    "text": "Geb deals 320% of Attack. If the target has no Shield, its Energy is reduced by 300. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 360%.",
     "cooldown 10 s, 400%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Goodbye...",
    "text": "+10% Attack and Max HP. Special Effect: basic attacks deal extra damage of 20% of Attack to Isolated enemies.",
    "levels": [
     "+15%, 30%.",
     "+20%, 40%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Sand Sonar",
    "text": "Casting a skill removes all enemies’ Stealth and gives him 3 stacks of Crit Up.",
    "levels": [
     "4 stacks.",
     "5."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Perimeter Defense",
    "text": "When HP falls below 30% he gets a Shield of 300% of Attack for 5 s. Once per battle.",
    "levels": [
     "400%.",
     "500%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "N'doul"
 },
 "Narancia": {
  "rarity": "SSR",
  "range": "6 (Ranged)",
  "keywords": [
   "Area Damage",
   "Burn",
   "Reveal Stealth"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,800",
   "Defense (Lv. 100)": "6,565",
   "HP (Lv. 100)": "246,200",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Aerial Bomb",
    "text": "Li’l Bomber fires at the target and drops bombs on all enemies within 2 tiles of it: 200% of Attack. For the next 5 s it deals an extra 100% of Attack (per second) to enemies in the area, with a 60% base chance to apply 1 stack of Burn.",
    "levels": [
     "220%, 110% per second.",
     "240%, 120%.",
     "260%, 130%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Get Him, Li'l Bomber!",
    "text": "Li’l Bomber advances and strafes: 450% of Attack to the target and enemies within 3 tiles behind it, and Immobilizes them for 1 s. Afterwards all affected enemies get 2 stacks of Damage Down. Cooldown 10 s.",
    "levels": [
     "cooldown 9 s, 500%.",
     "cooldown 8 s, 550%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Shoot Anything in Sight!",
    "text": "+10% Attack and Max HP. Special Effect: basic attacks deal extra damage of 10% of Attack to all enemies within 1 tile.",
    "levels": [
     "+15%, 15%.",
     "+20%, 25%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Breath Tracking",
    "text": "On dealing damage he has a 10% chance to inflict Suffocation. If the target is in Stealth, its Stealth is removed.",
    "levels": [
     "20%.",
     "30%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Radar Sign",
    "text": "While he is in battle, all allies get +10% Effect Hit.",
    "levels": [
     "15%.",
     "20%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "The first Ultimate deals additional damage equal to 10% of the target's missing HP (capped at 200% of Attack) and Stuns for 2 s.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true,
  "fullName": "Narancia Ghirga"
 },
 "Old Joseph": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Damage Transfer",
   "Forced Displacement",
   "Reveal Stealth"
  ],
  "stats": {
   "Attack (Lv. 100)": "17,800",
   "Defense (Lv. 100)": "7,201",
   "HP (Lv. 100)": "254,700",
   "Energy at battle start": "600",
   "Energy regeneration per second": "22",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Hermit Purple",
    "text": "Joseph wraps enemies with Hermit Purple. 80% chance to Stun the nearest enemy within 2 tiles for 4 s. After 1 s he binds the enemies within 4 tiles of the initial target and pulls them 4 tiles toward it, each with an 80% chance to be Immobilized for 3 s. For the next 5 s, when an affected enemy takes damage from basic attacks, the other affected enemies take 60% of that damage. The transfer is one-way and does not loop.",
    "levels": [
     "Stun and Immobilize chance 85%.",
     "90%.",
     "100%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Spirit Photograph",
    "text": "80% chance to apply 5 stacks of Damage Amplification to 1 random enemy within 5 tiles and remove its Stealth. Prefers units in Stealth. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 90%.",
     "cooldown 10 s, 100%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Get Better with Age",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Hamon Energy",
    "text": "+10% Shield and healing bonuses. Attacks against Vampires and Zombies deal extra damage equal to 2% of the target’s current HP, capped at 100% of his Attack.",
    "levels": [
     "+15%, 3%.",
     "+20%, 4%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Thorns Overgrowth",
    "text": "+6% to the Ultimate’s damage transfer ratio.",
    "levels": [
     "+10%.",
     "+14%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Joseph Joestar (Old)"
 },
 "Pet Shop": {
  "rarity": "SSR",
  "range": "6 (Ranged)",
  "keywords": [
   "Area Damage",
   "Crowd Control",
   "Chill",
   "Frostbite"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,900",
   "Defense (Lv. 100)": "6,517",
   "HP (Lv. 100)": "244,300",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Icicle Storm",
    "text": "Unleashes an icicle storm: 800% of Attack to all enemies within 5 tiles in a straight line, and all Chilled enemies are Frozen for 2 s. Then Pet Shop is Enhanced: her next 5 basic attacks deal 300% of Attack plus 30% splash damage to other enemies within 1 tile. Enhanced basic attacks generate no Energy. She can store up to 5 Enhanced basic attacks; casting again resets the charges.",
    "levels": [
     "850%, Enhanced attack 320%, splash 35%.",
     "900%, 340%, 40%.",
     "1000%, 360%, 50%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Frost Realm",
    "text": "Freezes an area: 400% of Attack to all enemies within 2 tiles of the target. For the next 5 s it applies 1 stack of Frostbite to all enemies in the area every second. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 450%.",
     "cooldown 10 s, 500%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Deadly Falcon",
    "text": "+10% Max HP and Attack. All skills have a 20% base chance to Chill the target. While she is in battle, all Chilled enemies take 6% more damage.",
    "levels": [
     "+15%, 8%.",
     "+20%, 10%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Freezing Air",
    "text": "Enhanced basic attacks have a 40% chance to apply 1 stack of Frostbite (splash damage can trigger this too).",
    "levels": [
     "50%.",
     "60%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Eye of Horus",
    "text": "Special Attack: regular and Enhanced basic attacks deal extra damage of 20% of Attack to Chilled enemies (splash damage can trigger this too).",
    "levels": [
     "30%.",
     "40%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "While in battle, all Chilled enemies lose 20 Energy per second.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true
 },
 "Speedwagon": {
  "rarity": "SR",
  "range": "4 (Ranged)",
  "keywords": [
   "Mass Shield",
   "Mass Healing",
   "Energy Restoration"
  ],
  "stats": {
   "Attack (Lv. 100)": "17,400",
   "Defense (Lv. 100)": "6,946",
   "HP (Lv. 100)": "252,300",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Don't Lay a Finger!",
    "text": "Deals 100% of Attack, then Empowers all allies within 3 tiles: removes 1 debuff from them and gives them a Shield of 16% of Speedwagon’s Max HP for 10 s.",
    "levels": [
     "120%, Shield 18%.",
     "140%, 20%.",
     "160%, 22%."
    ]
   },
   {
    "slot": "Skill",
    "name": "I Like Your Style",
    "text": "Empowers the ally with the highest Attack within 5 tiles with a Shield of 20% of Speedwagon’s Max HP for 10 s. During this time, whenever an enemy is defeated, Speedwagon and his Empowered allies restore 100 Energy. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 22%.",
     "cooldown 10 s, 24%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Speedwagon the Meddler",
    "text": "+10% Attack and Max HP. While he is in battle, he heals all shielded allies every 2 s for 4% of his Max HP.",
    "levels": [
     "+15%, 6%.",
     "+20%, 8%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "We Have to Help Him!",
    "text": "Restores 100 Energy whenever an ally casts their Ultimate (at most once every 5 s).",
    "levels": [
     "150.",
     "200."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Let Lovers Be Lovers",
    "text": "After casting a skill, all Empowered allies get 1 stack of Attack Speed Up. Whenever an Empowered ally assists in defeating an enemy, they gain 1 more stack (up to 2 times). Assist: the target is defeated within 3 s after a character deals damage.",
    "levels": [
     "number of stacks 2.",
     "3."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Robert E. O. Speedwagon"
 },
 "Stroheim": {
  "rarity": "SR",
  "range": "6 (Ranged)",
  "keywords": [
   "HP Restoration",
   "Forced Displacement"
  ],
  "stats": {
   "Attack (Lv. 100)": "11,800",
   "Defense (Lv. 100)": "10,100",
   "HP (Lv. 100)": "302,700",
   "Energy at battle start": "0",
   "Energy regeneration per second": "20",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Abdominal Machine Gun",
    "text": "Fires his abdominal machine gun: 400% of Defense to the nearest enemy within 6 tiles, knocking it back 2 tiles. After casting a skill, Stroheim restores HP equal to 1200% of his Defense.",
    "levels": [
     "500%, healing 1300%.",
     "600%, 1400%.",
     "800%, 1500%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Human Greatness",
    "text": "Repairs his framework: heals himself for 200% of Defense per second for 5 s. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 250%.",
     "cooldown 10 s, 300%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Embodiment of German Intellect",
    "text": "+10% Defense and Max HP. 3 stacks of Defense Up at the start of each battle.",
    "levels": [
     "+15%, 4 stacks.",
     "+20%, 5."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Surpassing Human Race",
    "text": "Casting a skill gives 1 stack of Block Up.",
    "levels": [
     "2 stacks.",
     "3."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Cyborg Form",
    "text": "When HP falls below 30% he is Stunned for 3 s to repair himself: 10 stacks of Defense Up and healing of 200% of Defense per second for 3 s. Once per battle.",
    "levels": [
     "300%.",
     "400%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Rudol von Stroheim"
 },
 "Santviento": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "HP Restoration",
   "Area Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "11,500",
   "Defense (Lv. 100)": "10,400",
   "HP (Lv. 100)": "310,200",
   "Energy at battle start": "200",
   "Energy regeneration per second": "26",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Devouring Cell",
    "text": "Burrows into an enemy: 1200% of Defense damage and restores HP equal to 800% of Defense; for every 10% of missing HP the healing is 5% higher.",
    "levels": [
     "healing 850%, damage 1300%.",
     "900%, 1400%.",
     "1000%, 1500%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Ribs Blades",
    "text": "Strikes with rib blades: 500% of Defense to all enemies within 1 tile and 2 stacks of Attack Down. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 550%.",
     "cooldown 10 s, 600%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Pillar Man",
    "text": "+10% Defense and Max HP. Gains 1 stack of Defense Up every 10 s; once the battle has lasted at least 20 s, each trigger gives 1 additional stack.",
    "levels": [
     "+15%, every 8 s.",
     "+20%, every 6 s."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Absorber",
    "text": "When any unit within 2 tiles is defeated, he restores 5% of Max HP and gains +5% Max HP (bonus capped at 20%).",
    "levels": [
     "7.5%, 7.5%.",
     "10%, 10%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Meat Invade",
    "text": "On dealing damage he applies 1 stack of Meat Invade to the target. For every unit in the battle affected by Meat Invade, he restores 1% of Max HP per 2 s.",
    "levels": [
     "1.5% (assumed per 2 s as well).",
     "2% (assumed per 2 s). We assume the interval is 2 s at every level, because most healing in the game works per 2 s. [Assumption]"
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Secco": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,300",
   "Defense (Lv. 100)": "6,536",
   "HP (Lv. 100)": "259,100",
   "Energy at battle start": "200",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Ground Liquefaction",
    "text": "Dashes up to 2 tiles toward the target and makes all enemies within 2 tiles of it Grounded for 6 s; he also has an 80% chance to apply 3 stacks of Block Down to them. Grounded enemies cannot leave the Ultimate’s area. All Grounded effects end when Secco is defeated.",
    "levels": [
     "85%.",
     "90%.",
     "100%."
    ]
   },
   {
    "slot": "Skill",
    "name": "I'll Finish You Off!",
    "text": "Liquefies the ground: 360% of Attack to enemies within 1 tile and 3 stacks of Defense Down. Cooldown 10 s.",
    "levels": [
     "cooldown 9 s, 380%.",
     "cooldown 8 s, 400%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Death from Underground",
    "text": "+10% Attack and Max HP. When HP falls below 30% he gets a Shield of 30% of Max HP for 5 s. Once per battle.",
    "levels": [
     "+15%, 40%.",
     "+20%, 50%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Sink Underground",
    "text": "After standing still for 3 s he gains 1 stack of Attack Up every 2 s. When casting a skill he gets a Shield of 100% of Attack for 5 s for every enemy hit.",
    "levels": [
     "150%.",
     "200%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Rockfall Spear",
    "text": "For 5 s after the Ultimate he deals 100% of Attack per second to all enemies within 2 tiles and heals himself for 10% of the damage dealt.",
    "levels": [
     "150%, 15%.",
     "200%, 20%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Takes 20% less damage while inside his Ultimate.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true
 },
 "Sportsmaxx": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Defense Down",
   "Damage Amplification"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,900",
   "Defense (Lv. 100)": "6,586",
   "HP (Lv. 100)": "261,300",
   "Energy at battle start": "200",
   "Energy regeneration per second": "28",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Corpse Manipulation",
    "text": "Raises 3 corpses that attack enemies for 5 s: 120% of Attack per second to 3 random enemies within 3 tiles, each with a 30% chance to apply 1 stack of Defense Down. Sports restores 50 Energy if the skill assists in defeating an enemy (assist: the target is defeated within 3 s after he deals damage).",
    "levels": [
     "35%, 130%.",
     "40%, 140%.",
     "50%, 150%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Invisible Stuffed Alligator",
    "text": "Raises an invisible crocodile corpse for 5 s: 40% of Attack per second to the target and 2 stacks of Defense Down. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 50% per second.",
     "cooldown 10 s, 60%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "I Will Eat Your Brains",
    "text": "+10% Attack and Max HP. When the Ultimate deals damage he has a 12% chance to apply 1 stack of Damage Amplification.",
    "levels": [
     "+15%, 16%.",
     "+20%, 20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "I Thirst!",
    "text": "On dealing damage he has a 12% chance to apply 1 stack of Bleed.",
    "levels": [
     "16%.",
     "20%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Those Who Rise from the Darkness, Limp Viscuit",
    "text": "On fatal damage he does not leave at once but becomes Unselectable for 6 s, then leaves the battlefield.",
    "levels": [
     "8 s.",
     "10 s."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Sports Maxx"
 },
 "Tarukus": {
  "rarity": "SR",
  "range": "2 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,000",
   "Defense (Lv. 100)": "6,183",
   "HP (Lv. 100)": "253,700",
   "Energy at battle start": "300",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Hell Heaven Snake Kill",
    "text": "Strangles the target with chains: 1500% of Attack and 2 stacks of Damage Amplification. Afterwards an 80% chance to Suppress the target for 2 s.",
    "levels": [
     "Suppress 85%, 1600%.",
     "90%, 1700%.",
     "100%, 1800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Chain Death Match",
    "text": "Chains the farthest enemy within 5 tiles and pulls it to himself: 520% of Attack. Cooldown 22 s.",
    "levels": [
     "cooldown 18 s, 580%.",
     "cooldown 14 s, 640%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Master of Slaughter",
    "text": "+10% Attack and Max HP. While he is in battle, all allies get +10% Resilience.",
    "levels": [
     "+15%, 15%.",
     "+20%, 20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Zombie",
    "text": "Restores 1% of Max HP every 3 s. On dealing damage he drains 2% of the target’s current HP, plus 1% more if the target is bleeding. Defeating an enemy restores 5% of Max HP. The lifesteal damage is capped at 40% of his Attack.",
    "levels": [
     "drain 3%.",
     "4%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Strangle",
    "text": "His Ultimate executes enemies below 10% HP; execution damage is capped at 300% of his Attack.",
    "levels": [
     "15% of Max HP.",
     "20%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Tonio Trendy": {
  "rarity": "SR",
  "range": "10 (Ranged)",
  "keywords": [
   "Mass Healing",
   "Dispel Debuffs",
   "Energy Restoration"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,000",
   "Defense (Lv. 100)": "7,944",
   "HP (Lv. 100)": "284,300",
   "Energy at battle start": "400",
   "Energy regeneration per second": "25",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Italian Cuisine",
    "text": "After the battle begins Tonio cooks on the battlefield instead of using basic attacks. While he is in battle he heals all allies within 3 tiles for 1% of his Max HP every 2 s. Casting immediately heals all allies within 3 tiles for 30% of his Max HP and permanently raises his passive HP restoration by 50% for the rest of the battle (up to 2 times). When he is hit by a strong crowd control, his passive HP restoration is disabled for 3 s.",
    "levels": [
     "passive 1.5% of Max HP, active 32%.",
     "2%, 34%.",
     "2.5%, 36%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Relieve Fatigue",
    "text": "Heals the ally with the lowest HP percentage within 5 tiles for 20% of Tonio’s Max HP. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 22%.",
     "cooldown 10 s, 25%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "A Chef's Purpose",
    "text": "+10% Attack and Max HP. While he is in battle, allies within 3 tiles get 10% more HP restoration and Shield effect.",
    "levels": [
     "+15%, 15%.",
     "+20%, 20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Pole Jam",
    "text": "When casting a skill or the Ultimate he dispels up to 3 debuffs from the affected allies. Passive healing does not trigger this.",
    "levels": [
     "up to 4.",
     "up to 5."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Welcome!",
    "text": "When casting the Ultimate he restores Energy to all affected allies for 5 s. Passive healing does not restore Energy.",
    "levels": [
     "20 Energy per second for 5 s, i.e. 100 in total. [Assumption]",
     "30 per second.",
     "40 per second."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Vivano Westwood": {
  "rarity": "SR",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Burst Damage",
   "Burn"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,400",
   "Defense (Lv. 100)": "6,512",
   "HP (Lv. 100)": "258,100",
   "Energy at battle start": "300",
   "Energy regeneration per second": "25",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "I Am the Strongest!",
    "text": "Strikes the target with an 80% chance to Stun it for 2 s, then strikes all enemies within 2 tiles: 600% of Attack and 5 stacks of Block Down.",
    "levels": [
     "Stun 85%, 650%.",
     "90%, 700%.",
     "100%, 800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Meteorite Fall",
    "text": "Summons a meteor on the target: 360% of Attack, plus 150% of Attack if the target is burning. Cooldown 10 s.",
    "levels": [
     "cooldown 9 s, 400%.",
     "cooldown 8 s, 440%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Beautiful Lights Emanating from Muscles",
    "text": "+10% Attack and Max HP. Casting a skill gives 3 stacks of Attack Up.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Pitch-Black Muscles",
    "text": "When a skill deals damage, Westwood has a 30% chance to apply 1 stack of Burn and Effect Res Down.",
    "levels": [
     "35%.",
     "40%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Meteor Shower",
    "text": "After casting 3 skills, the next skill also hits 1 random enemy within 2 tiles for 360% of Attack (the same enemy can be hit several times).",
    "levels": [
     "after 2 skills, 400%.",
     "after 1 skill, 440%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Will. A. Zeppeli": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Healing",
   "Energy Restoration"
  ],
  "stats": {
   "Attack (Lv. 100)": "17,000",
   "Defense (Lv. 100)": "7,108",
   "HP (Lv. 100)": "258,200",
   "Energy at battle start": "600",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Breathing Technique",
    "text": "Heals the ally with the lowest HP percentage within 5 tiles for 25% of Zeppeli’s Max HP and restores 80 Energy per second to them for 5 s.",
    "levels": [
     "30%, 90 Energy per second.",
     "35%, 100.",
     "40%, 120."
    ]
   },
   {
    "slot": "Skill",
    "name": "Sendo Wave Kick",
    "text": "400% of Attack, immediately breaks the target’s Shield and an 80% chance to Stun it for 2 s. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 450%, 90%.",
     "cooldown 10 s, 500%, 100%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Hamon Master",
    "text": "+10% Attack and Max HP. Skills apply 2 stacks of Block Down to the target.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Hamon Energy",
    "text": "+10% Shield and healing bonuses. Attacks against Vampires and Zombies deal extra damage equal to 2% of the target’s current HP, capped at 100% of his Attack.",
    "levels": [
     "+15%, 3%.",
     "+20%, 4%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Deep Pass Overdrive",
    "text": "If the battle has lasted at least 10 s, he gives 5 stacks of Attack Up to the ally with the highest Attack within 5 tiles and restores their Energy by 200 per second for 3 s.",
    "levels": [
     "after 8 s.",
     "after 5 s."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "While in battle, all allies within 2 tiles gain 10% Attack.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true,
  "fullName": "Will A. Zeppeli"
 },
 "Anjuro": {
  "rarity": "R",
  "range": "4 (Ranged)",
  "keywords": [
   "Area Damage",
   "Debuff"
  ],
  "stats": {
   "Attack (Lv. 100)": "16,700",
   "Defense (Lv. 100)": "5,697",
   "HP (Lv. 100)": "214,900",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "I'm Going to Kill You One Day!",
    "text": "Deploys an air humidifier that lasts 20 s. Every second it has a 60% chance to inflict Dampness on enemies within 5 tiles.",
    "levels": [
     "chance 70%.",
     "80%.",
     "100%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Liquid Attack",
    "text": "Aqua Necklace strikes the target in 3 swift hits of 200% of Attack each. Cooldown 10 s.",
    "levels": [
     "cooldown 9 s, 250% per hit.",
     "cooldown 8 s, 300%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Don't Get Cocky!",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Time to Wrap It Up",
    "text": "All attacks against enemies with Dampness deal extra damage equal to 1% of the target’s missing HP, capped at 40% of Anjuro’s Attack.",
    "levels": [
     "1.5% of missing HP.",
     "2%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Aqua Necklace",
    "text": "On dealing damage, Aqua Necklace deals extra damage of 20% of Attack to enemies with Dampness within 2 tiles.",
    "levels": [
     "30%.",
     "40%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Anjuro Katagiri"
 },
 "Blueford": {
  "rarity": "R",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Burst Damage",
   "Defense Reduction"
  ],
  "stats": {
   "Attack (Lv. 100)": "19,900",
   "Defense (Lv. 100)": "6,362",
   "HP (Lv. 100)": "266,000",
   "Energy at battle start": "300",
   "Energy regeneration per second": "28",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Coup De Grace!",
    "text": "Rapidly whirls his greatsword: 1000% of Attack plus 20% of the target’s missing HP. The missing-HP damage is capped at 500% of Blueford’s Attack.",
    "levels": [
     "1100% plus 25% of missing HP.",
     "1200% plus 30%.",
     "1300% plus 40%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Danse Macabre Hair",
    "text": "Brandishes the greatsword with his hair: 180% of Attack to all enemies within 2 tiles. Every basic attack that hits shortens the cooldown by 1 s. Cooldown 20 s.",
    "levels": [
     "cooldown 18 s, 220%.",
     "cooldown 16 s, 240%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Knight's Flowers",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Life-Leeching Hair",
    "text": "Restores 1% of Max HP every 3 s. On dealing damage he drains 2% of the target’s current HP, plus 1% more if the target is bleeding. Defeating an enemy restores 5% of Max HP. The lifesteal damage is capped at 40% of his Attack.",
    "levels": [
     "drain 3%.",
     "4%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Knight's Whisper",
    "text": "The Ultimate applies 4 stacks of Defense Down to the target.",
    "levels": [
     "6 stacks.",
     "8."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Gwess": {
  "rarity": "R",
  "range": "1 (Melee)",
  "keywords": [
   "Single-Target Damage",
   "Crowd Control"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,500",
   "Defense (Lv. 100)": "5,977",
   "HP (Lv. 100)": "216,300",
   "Energy at battle start": "400",
   "Energy regeneration per second": "24",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Good Boy!",
    "text": "G.G. Dolls unleashes its power on the target: 1200% of Attack and the target is Shrunken for 5 s. When Gwess is hit by any crowd control, all Shrunken effects she applied are removed.",
    "levels": [
     "1300%.",
     "1400%.",
     "1500%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Let's Be Friends from Now On",
    "text": "Smites the target with a bench: 200% of Attack. Cooldown 10 s.",
    "levels": [
     "cooldown 9 s, 250%.",
     "cooldown 8 s, 300%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "G.G. Dolls",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "I Love You",
    "text": "All attacks against Shrunken enemies deal extra damage of 10% of Attack.",
    "levels": [
     "15%.",
     "25%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Trample on My Heart",
    "text": "For every attack a Shrunken enemy makes on Gwess within 10 s, that enemy takes damage equal to 40% of Gwess’s Attack.",
    "levels": [
     "60%.",
     "80%. Unclear whether the 10 s start when Shrunken is applied (then effectively 5 s) or after it ends; to be tested."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Leaky Eye Luca": {
  "rarity": "R",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Burst Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "16,300",
   "Defense (Lv. 100)": "5,804",
   "HP (Lv. 100)": "231,300",
   "Energy at battle start": "200",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Shovel Swirl",
    "text": "Swings the iron shovel at nearby enemies: 400% of Attack to enemies within 2 tiles.",
    "levels": [
     "450%.",
     "500%.",
     "600%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Shovel Smite",
    "text": "Smites the target with the iron shovel: 340% of Attack. Every basic attack that hits shortens the cooldown by 1 s. Cooldown 20 s.",
    "levels": [
     "cooldown 18 s, 380%.",
     "cooldown 16 s, 420%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Furious Roar",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Three Noes of Friendship",
    "text": "Casting a skill gives 1 stack of Crit Up.",
    "levels": [
     "2 stacks.",
     "3."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "You're Done For!",
    "text": "Whenever Luca assists in defeating an enemy he gains 1 stack of Attack Up. An assist counts if the target is defeated within 3 s after a character deals damage.",
    "levels": [
     "2 stacks.",
     "3."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Maria": {
  "rarity": "R",
  "range": "4 (Ranged)",
  "keywords": [
   "Area Damage",
   "Crowd Control",
   "Damage Amplification"
  ],
  "stats": {
   "Attack (Lv. 100)": "15,100",
   "Defense (Lv. 100)": "6,493",
   "HP (Lv. 100)": "236,100",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Stick Together",
    "text": "Mariah releases metal parts that are drawn by Magnetic Force: 120% of Attack to all enemies affected by Magnetic Force, each with an 80% chance to be Stunned for 2 s. Can only be used while units with Magnetic Force are on the battlefield.",
    "levels": [
     "Stun 85%, 130%.",
     "90%, 140%.",
     "100%, 150%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Power Sockets",
    "text": "Summons power sockets in an area and applies 1 stack of Magnetic Force to all enemies within 2 tiles of the target. When Mariah is hit by any crowd control, all Magnetic Force stacks on enemies are removed. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s.",
     "cooldown 10 s."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Goddess Bast",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Magnetic Pull",
    "text": "Her skills have a 20% chance to Suppress all affected enemies for 1 s.",
    "levels": [
     "30%.",
     "40%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Repel Each Other",
    "text": "When 2 enemies with 5 or more stacks of Magnetic Force are within 1 tile of each other, they instantly take damage equal to 80% of Mariah’s Attack and are Stunned for 2 s. Then a 5 s cooldown applies, separately for each unit.",
    "levels": [
     "90%.",
     "100%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Mariah"
 },
 "Pesci": {
  "rarity": "SSR",
  "range": "4 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Crowd Control",
   "Forced Displacement"
  ],
  "stats": {
   "Attack (Lv. 100)": "15,000",
   "Defense (Lv. 100)": "6,493",
   "HP (Lv. 100)": "232,800",
   "Energy at battle start": "0",
   "Energy regeneration per second": "20",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Fisher Man",
    "text": "Pesci hurls a fishing hook at the farthest enemy within 6 tiles: 1400% of Attack once. While channeling for 3 s he pulls the target 1 tile toward himself every second, and the target stays Stunned the whole time. He cannot use basic attacks while channeling, crowd control interrupts the skill, and dispelling the target’s Stun interrupts it too.",
    "levels": [
     "1500%.",
     "1600%.",
     "1800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Took the Bait!",
    "text": "Entangles the target with fishing line and restricts its movement: 270% of Attack and an 80% chance to Stun it for 1 s. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 300%, 90%.",
     "cooldown 10 s, 350%, 100%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Pesci's Resolve",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Reel You In",
    "text": "Restores 60% of Max Energy at the start of each battle.",
    "levels": [
     "80%.",
     "100%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Unseverable Fisher Man Line",
    "text": "If Pesci takes damage while channeling his Ultimate, 10% of that damage is transferred to the target of the Ultimate.",
    "levels": [
     "15%.",
     "20%."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "Immune to crowd control for the first 5 s of battle.",
    "levels": []
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "oldStats": true
 },
 "Rubber Soul": {
  "rarity": "R",
  "range": "1 (Melee)",
  "keywords": [
   "HP Restoration",
   "Area Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "10,200",
   "Defense (Lv. 100)": "9,007",
   "HP (Lv. 100)": "281,400",
   "Energy at battle start": "0",
   "Energy regeneration per second": "30",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Yellow Temperance Erosion",
    "text": "In combat, whenever Yellow Temperance deals damage or Rubber Soul takes melee damage, 1 stack of Yellow Temperance is applied to the target or attacker. Casting deals 400% of Defense to all enemies within 2 tiles and applies 1 stack of Yellow Temperance.",
    "levels": [
     "500% of Defense.",
     "600%.",
     "800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "I Have Luck On My Side",
    "text": "Absorbs all Yellow Temperance stacks from enemies within 2 tiles. The in-game text says “2 stacks”; testing shows that enemies that are not directly adjacent are hit, so 2 tiles. Every absorbed stack heals Rubber Soul for 20% of his Defense. This removes all Yellow Temperance stacks from nearby enemies. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 30% of Defense per stack.",
     "cooldown 10 s, 40%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "My Stand Is Armor",
    "text": "+10% Defense and Max HP. Takes 6% less damage from melee attacks.",
    "levels": [
     "+15%, 8%.",
     "+20%, 10%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "I Don't Have Any Weaknesses",
    "text": "Whenever a unit with Yellow Temperance is defeated, Rubber Soul restores 6% of his Max HP.",
    "levels": [
     "8%.",
     "10%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Slow Eater",
    "text": "Whenever Yellow Temperance deals damage, Rubber Soul heals for 30% of the damage dealt.",
    "levels": [
     "40%.",
     "50%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Sale": {
  "rarity": "R",
  "range": "8 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Counterattack"
  ],
  "stats": {
   "Attack (Lv. 100)": "17,800",
   "Defense (Lv. 100)": "5,716",
   "HP (Lv. 100)": "206,800",
   "Energy at battle start": "0",
   "Energy regeneration per second": "20",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Power Release",
    "text": "Sale taps a frozen stone to build up kinetic energy and releases it after 3 s: 1200% of Attack to the first enemy on the line between Sale and his target. No basic attacks while channeling; crowd control interrupts. If the target is defeated during the channel, the skill is interrupted and 50% of the consumed Energy is returned.",
    "levels": [
     "1300%.",
     "1400%.",
     "1500%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Flawless Fixity",
    "text": "Arts & Crafts attack the target: 320% of Attack and Immobilization for 2 s. Cooldown 15 s.",
    "levels": [
     "cooldown 13 s, 340%.",
     "cooldown 10 s, 360%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Arts & Crafts",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Nowhere to Run",
    "text": "When attacked by an enemy within 2 tiles, Sale has a 30% chance to Incapacitate the attacker for 3 s (once every 5 s).",
    "levels": [
     "40%.",
     "50%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Fixed Position",
    "text": "When hit by a skill that displaces him, he resists the displacement. Once every 20 s.",
    "levels": [
     "cooldown 15 s.",
     "10 s."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Shigechiyo": {
  "rarity": "R",
  "range": "4 (Ranged)",
  "keywords": [
   "Area Damage",
   "Debuff"
  ],
  "stats": {
   "Attack (Lv. 100)": "16,800",
   "Defense (Lv. 100)": "5,697",
   "HP (Lv. 100)": "213,300",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Harvest",
    "text": "Summons a swarm of Stand creatures. He channels for 5 s: 50% of Attack per second to enemies within 3 tiles and their Energy is reduced by 200 per second.",
    "levels": [
     "60% per second.",
     "70%.",
     "80%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Chuckle",
    "text": "Harvest leaps onto an enemy and attacks 4 times swiftly, 80% of Attack per hit. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 100% per hit.",
     "cooldown 10 s, 120%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "I Want to Protect Dad and Mom",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "I Won't Ever Forgive You Again!",
    "text": "On dealing damage Harvest has a 10% chance to deal extra damage of 20% of Attack.",
    "levels": [
     "15%, 30%.",
     "20%, 40%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Inject Alcohol",
    "text": "On dealing damage Harvest has an 8% chance to apply 1 stack of Bleed and Effect Res Down.",
    "levels": [
     "10%.",
     "12%."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes.",
  "fullName": "Shigekiyo Yangu"
 },
 "Squalo": {
  "rarity": "R",
  "range": "10 (Ranged)",
  "keywords": [
   "Single-Target Damage",
   "Crowd Control",
   "Forced Displacement"
  ],
  "stats": {
   "Attack (Lv. 100)": "18,800",
   "Defense (Lv. 100)": "6,073",
   "HP (Lv. 100)": "222,800",
   "Energy at battle start": "400",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Rip Out Throat",
    "text": "Crush swiftly attacks the target’s throat: 240% of Attack per second for 4 s, and the target is Silenced meanwhile. No basic attacks while channeling; crowd control interrupts.",
    "levels": [
     "260% per second.",
     "280%.",
     "300%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Latched On",
    "text": "Crush leaps from beneath the target: 200% of Attack to the farthest enemy within 6 tiles and its Energy is reduced by 200. Cooldown 14 s.",
    "levels": [
     "cooldown 12 s, 250%.",
     "cooldown 10 s, 300%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Crush",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Fatal Bite",
    "text": "On dealing damage Crush has a 10% chance to deal extra damage of 40% of Attack.",
    "levels": [
     "60%.",
     "80%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Instant Flash",
    "text": "The Ultimate drags the target 1 tile toward Squalo, once per cast.",
    "levels": [
     "2 tiles.",
     "3 tiles."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Straizo": {
  "rarity": "R",
  "range": "1 (Melee)",
  "keywords": [
   "Area Damage",
   "Burst Damage"
  ],
  "stats": {
   "Attack (Lv. 100)": "22,900",
   "Defense (Lv. 100)": "6,656",
   "HP (Lv. 100)": "235,400",
   "Energy at battle start": "600",
   "Energy regeneration per second": "15",
   "Movement speed": "300"
  },
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Space Ripper Stingy Eyes",
    "text": "Compresses the fluid in his eyeball and fires a penetrating attack: 800% of Attack to all enemies on a straight line toward his target, up to 4 tiles. Every enemy hit lowers the damage to the following enemies by 50%, down to a minimum of 100% of his Attack.",
    "levels": [
     "850%.",
     "900%.",
     "1000%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Piddling Fool",
    "text": "Dashes to the target from up to 4 tiles away, deals 100% of Attack and gains 2 stacks of Crit Up. Cooldown 22 s.",
    "levels": [
     "cooldown 17 s, 140%.",
     "cooldown 12 s, 180%."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Show You No Mercy!",
    "text": "+10% Attack and Max HP.",
    "levels": [
     "+15%.",
     "+20%."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Vampirism",
    "text": "Restores 1% of Max HP every 3 s. On dealing damage he drains 2% of the target’s current HP, plus 1% more if the target is bleeding. Defeating an enemy restores 5% of Max HP. The lifesteal damage is capped at 40% of his Attack.",
    "levels": [
     "drain 3%.",
     "4%."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Hamon Neutralization",
    "text": "Against Hamon masters he is immune to the extra damage of Hamon energy effects. When attacking or being attacked he has a 10% chance to restore 40 Energy.",
    "levels": [
     "20%, 60 Energy.",
     "30%, 80."
    ]
   }
  ],
  "statsNote": "Lv. 100 values: Hideout Gacha, 2026-11-09. Reference for comparing characters, not measured. Kit text may predate the latest skill changes."
 },
 "Dio": {
  "rarity": "SSR",
  "range": "6",
  "keywords": [
   "Crowd Control",
   "Burst Damage"
  ],
  "stats": {},
  "statsNote": "Kit from in-game text. Base stats not yet known.",
  "kit": [
   {
    "slot": "Ultimate",
    "name": "The World",
    "text": "Freezes all units except himself in Time Stop for 5 s. Locks the current target, hurls 3 sets of throwing daggers toward it, then delivers a devastating strike. Each set deals 100% of Attack to all enemies within 2 tiles of the target and has a 40% base chance to inflict 1 stack of Bleed. The final strike deals 600% of Attack plus 20% of the target’s current HP, capped at 400% of Dio’s Attack.",
    "levels": [
     "Daggers 120% per set, strike 650%.",
     "Daggers 140%, strike 700%. Each Ultimate adds 1 extra set of daggers to the next one, capped at 6 in total.",
     "Daggers 160%, strike 800%. The Ultimate also Stuns the target for 2 s."
    ]
   },
   {
    "slot": "Skill",
    "name": "Futile! Futile! Futile!",
    "text": "200% of Attack to all enemies within 2 tiles of the target, with a 40% base chance to Stun each for 1 s. Deals an extra 100% of Attack to Bleeding enemies. Cooldown 14 s.",
    "levels": [
     "Cooldown 12 s, 250%.",
     "Cooldown 10 s, 300%. Extends the duration of Bleed on the target by 5 s."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "World Dominator",
    "text": "+10% Max HP and Attack. Takes 20% less damage from ranged attacks. Before being hit by a melee attack, knocks the attacker back 2 tiles and Stuns them for 0.5 s. Cooldown 14 s.",
    "levels": [
     "15% bonuses, cooldown 12 s.",
     "20% bonuses, cooldown 10 s. Casting the Ultimate pulls all enemies within 3 tiles of the target to its location."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Incarnation of Evil",
    "text": "Attacks and Skills ignore the target’s Stealth. Restores 1% of Max HP every 3 s. Dealing damage drains 2% of the target’s current HP, plus 1% if it is Bleeding; the drain is capped at 40% of Dio’s Attack. Defeating an enemy restores 5% of Max HP.",
    "levels": [
     "HP drain 3%.",
     "HP drain 4%. Damage to a Bleeding enemy deals an extra 30% of Attack per Bleed stack, once every 10 s per target."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Evil Charm",
    "text": "Each Basic Attack triggers 2 bonus attacks dealing 30% of Attack. Bonus attacks reduce the cooldown of all skills by 0.5 s.",
    "levels": [
     "Bonus damage 40%.",
     "Bonus damage 50%. At battle start, Silences all enemies for 3 s (no Skills or Ultimates). Dio is not affected."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "All enemies lose 10% Attack and Defense.",
    "levels": []
   }
  ],
  "fullName": "Dio Brando"
 },
 "Vanilla Ice": {
  "rarity": "SSR",
  "range": "1 (Melee)",
  "keywords": [
   "Unselectable",
   "Self Heal"
  ],
  "stats": {},
  "statsNote": "In-game name: Cool Ice · Stand: Cream. Base stats not yet known.",
  "kit": [
   {
    "slot": "Ultimate",
    "name": "Void Realm",
    "text": "Becomes Unselectable, locks onto the farthest enemy and charges straight at it. Deals 600% of Attack to all enemies within 2 tiles along the path and inflicts 1 stack of Bleed on each.",
    "levels": [
     "Damage 650%.",
     "Damage 700%. Negates the target’s Shield.",
     "Damage 800%."
    ]
   },
   {
    "slot": "Skill",
    "name": "Ashes to Ashes",
    "text": "Deals 400% of Attack and Dismantles the target. Cooldown 14 s.",
    "levels": [
     "Cooldown 12 s, 450%.",
     "Cooldown 10 s, 500%. Reduces the target’s Energy by 200."
    ]
   },
   {
    "slot": "Passive 1 (★2)",
    "name": "Cream",
    "text": "+10% Max HP and Attack. When HP drops below 50%, he leaves the battlefield for 3 s (cannot be targeted, his damage over time keeps working). Cooldown 20 s.",
    "levels": [
     "15% bonuses, cooldown 15 s.",
     "20% bonuses, cooldown 10 s."
    ]
   },
   {
    "slot": "Passive 2 (★3)",
    "name": "Vampire",
    "text": "Restores 1% of Max HP every 3 s. Damage drains 2% of the target’s current HP, plus 1% if it is Bleeding. Defeating an enemy restores 5% of Max HP. Lifesteal is capped at 40% of Attack.",
    "levels": [
     "Drain 3%.",
     "Drain 4%. While off the battlefield, restores 4% of Max HP per second."
    ]
   },
   {
    "slot": "Passive 3 (★5)",
    "name": "Dark Spirit",
    "text": "The Ultimate has a 40% base chance to Dismantle the enemies it hits.",
    "levels": [
     "60% chance.",
     "80% chance. Against an already Dismantled target, the Ultimate deals an extra 20% of its missing HP, capped at 600% of Attack."
    ]
   },
   {
    "slot": "Max passive (★6)",
    "name": "",
    "text": "The Ultimate deals extra damage equal to 20% of the target’s missing HP, capped at 400% of Attack, and Stuns the target for 2 s.",
    "levels": []
   }
  ]
 }
};

// Tooltips from compendium chapter 3 (Effects). Key = word to highlight.
export const KEYWORDS = {
 "AoE Damage Up": "Buff · 10 s, up to 10 stacks: +5% AoE damage dealt per stack.",
 "Attack Speed Up": "Buff · 10 s, up to 10 stacks: +5% Attack Speed per stack.",
 "Attack Up": "Buff · 10 s, up to 10 stacks: +5% Attack per stack.",
 "Block Up": "Buff · 10 s, up to 10 stacks: +5% Block Rate per stack.",
 "Crit Res Up": "Buff · 10 s, up to 10 stacks: +5% Crit Res Rate per stack.",
 "Crit Up": "Buff · 10 s, up to 10 stacks: +5% Crit Rate per stack.",
 "Damage Reflection": "Buff · 5 s: The carrier takes 20% less damage and, when attacked, deals 100% of Giorno’s Attack to the attacker.",
 "Damage Res": "Buff · 10 s, up to 10 stacks: -5% damage taken per stack.",
 "Damage Up": "Buff · 10 s, up to 10 stacks: +5% damage dealt per stack.",
 "Defense Up": "Buff · 10 s, up to 10 stacks: +5% Defense per stack.",
 "Effect Hit Up": "Buff · 10 s, up to 10 stacks: +5% Effect Hit per stack.",
 "Effect Res Up": "Buff · 10 s, up to 10 stacks: +5% Effect Res per stack.",
 "Electricity": "Buff · 25 s, up to 5 stacks: +5% Crit Rate per stack.",
 "Empower": "Buff · 10 s: Restores 20 Energy per second.",
 "Energy Overload": "Buff · -, stacks up to 10: Casting next Ultimate, consumes stacks to launch extra hits.",
 "Enraged": "Buff · until end of battle: +20% Attack and Defense.",
 "Growth": "Buff · up to 10 stacks: +5% Crit Rate per stack. No duration listed.",
 "Happiness": "Buff · 5 s: The carrier’s HP cannot fall below 1.",
 "Healing Bonus Up": "Buff · 10 s, up to 10 stacks: +5% healing given per stack.",
 "Healing Up": "Buff · 10 s, up to 10 stacks: +5% healing received per stack.",
 "Incisive": "Buff: Basic attacks have an 80% chance to deal 400% of Attack to all targets within 2 tiles.",
 "Onomatopoeia": "Buff · 10 s: Protects the carrier (12% less damage taken) and deals 280% of Koichi’s Attack per second to all enemies within 2 tiles (skill Lv. 1). At the end it deals 560% of his Attack to all enemies in the area and Immobilizes them for 3 s.",
 "Punish Evil": "Buff · 5 s: +20% Crit Rate, Damage Reduction and Effect Resistance, and 10% of Max HP restored per second.",
 "Regeneration": "Buff · 5 s: When it expires, or when the carrier’s HP drops below 30%, it restores HP equal to 30% of Giorno’s Max HP (skill Lv. 1).",
 "Relief": "Buff · 5 s: After being healed, the carrier takes 10% less damage for 5 s.",
 "Repair": "Buff · every 6 s: Triggers automatically every 6 s and restores 10% of Max HP.",
 "Shield Bonus Up": "Buff · 10 s, up to 10 stacks: +5% Shield received per stack.",
 "Stealth": "Buff · each skill sets its own duration: While other non-Stealth allies are on the battlefield, the carrier is not prioritized as a target.",
 "Thorns": "Buff: When taking damage, deals 300% of Defense to all enemy units on adjacent tiles. Cooldown 3 s.",
 "Unselectable": "Buff · each skill sets its own duration: Cannot be targeted by any unit’s attacks or skills.",
 "Attack Down": "Debuff · 10 s, up to 10 stacks: -5% Attack per stack.",
 "Attack Mark": "Debuff · 10 s: After being hit 3 times by Hol Horse’s attacks, the target takes damage equal to 5% of its Max HP, capped at 200% of Hol Horse’s Attack.",
 "Attack Speed Down": "Debuff · 10 s, up to 10 stacks: -5% Attack Speed per stack.",
 "Barnacle": "Debuff · 10 s, up to 10 stacks: Damage over time: 10% of the inflicter’s Attack per second per stack.",
 "Bleed": "Debuff · 10 s, up to 10 stacks: Damage over time: 15% of the inflicter’s Attack per second per stack.",
 "Block Down": "Debuff · 10 s, up to 10 stacks: -5% Block Rate per stack.",
 "Burn": "Debuff · 10 s, up to 10 stacks: Damage over time: 15% of the inflicter’s Attack per second per stack.",
 "Chill": "Debuff · 10 s: -30% Attack Speed.",
 "Crit Down": "Debuff · 10 s, up to 10 stacks: -5% Crit Rate per stack.",
 "Crit Res Down": "Debuff · 10 s, up to 10 stacks: -5% Crit Res per stack.",
 "Damage Amplification": "Debuff · 10 s, up to 10 stacks: +5% damage taken per stack.",
 "Damage Down": "Debuff · 10 s, up to 10 stacks: -5% damage dealt per stack.",
 "Dampness": "Debuff · 10 s: -30% Effect Res. Comes from the Rain weathers (Rain, Downpour, Thunderstorm, Acid Rain) or from Anjuro.",
 "Defense Down": "Debuff · 10 s, up to 10 stacks: -5% Defense per stack.",
 "Effect Hit Down": "Debuff · 10 s, up to 10 stacks: -5% Effect Hit per stack.",
 "Effect Res Down": "Debuff · 10 s, up to 10 stacks: -5% Effect Res per stack.",
 "Frost": "Debuff · 10 s, up to 10 stacks: -2% Defense, healing received and Energy regeneration per stack.",
 "Frostbite": "Debuff · 10 s, up to 10 stacks: Damage over time: 15% of the inflicter’s Attack per second per stack.",
 "Grievous Wound": "Debuff · 10 s, up to 10 stacks: -5% healing received per stack.",
 "Hierophant’s Mark": "Debuff · 10 s: Marked by Hierophant Green. When hit by a basic attack, the target takes extra damage equal to 10% of the marker’s Attack.",
 "Magnetic Force": "Debuff · rest of the battle, up to 20 stacks: +1% damage taken from all sources per stack. Gains 1 stack every 2 s.",
 "Marked Target": "Debuff · up to 5 stacks: Each stack gives Mista’s attacks against the unit +2% Crit Rate.",
 "Meat Invade": "Debuff · 10 s, up to 10 stacks: Damage over time: 60% of the inflicter’s Attack per second per stack.",
 "Micro Plankton": "Debuff · 10 s: Damage over time: 20% of F.F.’s Attack per second. Every tick counts as 1 basic attack of F.F.",
 "Mold Infection": "Debuff · 20 s, up to 8 stacks: Damage over time: 30% of the inflicter’s Attack per second per stack.",
 "Senility": "Debuff · 30 s, up to 10 stacks: -3% Attack and Defense per stack.",
 "Shackled": "Debuff: -30% Attack and Attack Speed; no skills can be cast meanwhile.",
 "Spirit Influence": "Debuff · 20 s, up to 10 stacks: Damage over time: 15% of the inflicter’s Attack per second per stack.",
 "Suffocation": "Debuff · 5 s: The target cannot enter Stealth.",
 "Unlucky Spot": "Debuff · 10 s: -3,750 Crit Res (skill Lv. 1).",
 "Yellow Temperance": "Debuff · 10 s, up to 10 stacks: Damage over time: 60% of the inflicter’s Defense per second per stack. Lowers the carrier’s Defense by 20% and raises its Attack by 20% (does not stack). Values from Hideout; the scaling stat could not be checked in the game.",
 "Confused": "Strong CC · 3 s: Forces the target to attack its allies with basic attacks.",
 "Deflated": "Strong CC · 5 s: The target cannot take any action.",
 "Frozen": "Strong CC · each skill sets its own duration: The target cannot take any action.",
 "Grounded": "Strong CC · 6 s: The target cannot leave a designated area.",
 "Incapacitated": "Strong CC · each skill sets its own duration: The target cannot take any action.",
 "Stunned": "Strong CC · each skill sets its own duration: The target cannot take any action. Different skills apply it with different durations.",
 "Suppressed": "Strong CC · each skill sets its own duration: The target cannot take any action and the effect cannot be dispelled. Different skills apply it with different durations.",
 "Time Stop": "Strong CC: The target cannot take any action, restore HP, block, dodge or become Unselectable. Cannot be dispelled.",
 "Disarmed": "Weak CC · each skill sets its own duration: No basic attacks; skills can still be cast. Different skills apply it with different durations.",
 "Immobilized": "Weak CC · each skill sets its own duration: Cannot move or use displacement skills; other skills and basic attacks still work. Different skills apply it with different durations.",
 "Shrunken": "Weak CC · 3 and 5s: Cannot attack or cast skills. Formaggio applies it for 3 s, Gwess for 5 s.",
 "Silenced": "Weak CC · each skill sets its own duration: No skills; basic attacks still work. Different skills apply it with different durations.",
 "Isolated": "State · 6 s: Triggers when there are no allies within 1 tile. Also exists as a debuff that lasts 6 s; when Diavolo’s passive applies it, it cannot be dispelled during that time.",
 "Sand Shield": "State: Absorbs all damage meant for Iggy first. When it breaks from excess damage, all of Iggy’s debuffs are removed.",
 "Stun": "Strong CC · each skill sets its own duration: The target cannot take any action. Different skills apply it with different durations.",
 "Silence": "Weak CC · each skill sets its own duration: No skills; basic attacks still work. Different skills apply it with different durations.",
 "Shrink": "Weak CC · 3 and 5s: Cannot attack or cast skills. Formaggio applies it for 3 s, Gwess for 5 s.",
 "Freeze": "Strong CC · each skill sets its own duration: The target cannot take any action.",
 "Stealthed": "Buff · each skill sets its own duration: While other non-Stealth allies are on the battlefield, the carrier is not prioritized as a target.",
 "Chilled": "Debuff · 10 s: -30% Attack Speed.",
 "Mold": "Debuff · 20 s, up to 8 stacks: Damage over time: 30% of the inflicter’s Attack per second per stack.",
 "Immobilize": "Weak CC · each skill sets its own duration: Cannot move or use displacement skills; other skills and basic attacks still work. Different skills apply it with different durations.",
 "Disarm": "Weak CC · each skill sets its own duration: No basic attacks; skills can still be cast. Different skills apply it with different durations.",
 "Suppress": "Strong CC · each skill sets its own duration: The target cannot take any action and the effect cannot be dispelled. Different skills apply it with different durations.",
 "Incapacitate": "Strong CC · each skill sets its own duration: The target cannot take any action.",
 "Deflate": "Strong CC · 5 s: The target cannot take any action.",
 "Dismantle": "Debuff: Attack and Defense reduced by 20%. Cannot be dispelled and lasts for the rest of the battle, but expires once the unit receives healing equal to 30% of its Max HP.",
 "Dismantles": "Debuff: Attack and Defense reduced by 20%. Cannot be dispelled and lasts for the rest of the battle, but expires once the unit receives healing equal to 30% of its Max HP.",
 "Dismantled": "Debuff: Attack and Defense reduced by 20%. Cannot be dispelled and lasts for the rest of the battle, but expires once the unit receives healing equal to 30% of its Max HP."
};
