export const EVENT_META = {
  title: "Blazing Onslaught 4",
  guildSize: 50,
  days: 5,
  triesPerDay: 3,
  timezoneLabel: "CET (UTC+1)",
  resetNote: "Daily boundaries follow the 05:00 AM server reset (grouped by event day). Timestamps shown in CET (UTC+1).",
  hpDisclaimer: "Boss HP scales up to Round 10; the stage screenshots shown here are from Round 10+, so the visible HP values are representative."
};

export const STAGE_CONFIG = {
  "Chaka": {
    displayName: "Chaka",
    adds: 2,
    image: "assets/stages/chaka.jpg",
    color: "#f59e0b",
    weather: null,
    weatherEffect: null,
    baseStats: { round: 21, atk: "13.8k", def: "25.9k", hp: "1.7B" },
    stageEffect: "Takes reduced damage while channeling his ultimate. Takes massively increased melee damage for a short time after ultimate ends.",
    kitNote: "Bosses have -100% Healing Bonus and 0% Crit Rate in detailed stats (no healing / no crits).",
    kit: [
      { type: "Ultimate", text: "Gains 5 stacks of ATK Up and ATK SPD Up. For 5s, gains +1 stack of each on assist (target defeated within 3s of taking damage)." },
      { type: "Skill (18s CD)", text: "400% ATK slash; 200% ATK in a 4-tile cone behind. Inflicts 2 stacks of DEF Down. Basic attacks reduce CD by 1s." },
      { type: "Passive 1", text: "Attacks have a 50% chance to penetrate 10% of the target's DEF." },
      { type: "Passive 2", text: "On defeat (if ultimate was used), the killer is confused for 3s and gains +30% ATK and ATK SPD." }
    ]
  },
  "Hol Horse": {
    displayName: "Hol Horse",
    adds: 5,
    image: "assets/stages/hol_horse.jpg",
    color: "#ef4444",
    weather: null,
    weatherEffect: null,
    baseStats: { round: 21, atk: "13.4k", def: "25.9k", hp: "1.7B" },
    stageEffect: "Every 10 seconds, fully restores energy of all characters on both sides. In addition, your skill damage is greatly boosted for 3 seconds.",
    kitNote: "Bosses have -100% Healing Bonus and 0% Crit Rate in detailed stats (crit-triggered effects cannot proc).",
    kit: [
      { type: "Ultimate", text: "Fires 10 shots over 5s (300% ATK each to first enemy in line; +1 shot per ATK SPD Up stack). Counts as basic attacks. Interruptible by CC." },
      { type: "Skill (15s CD)", text: "Deals 200% ATK damage and inflicts Attack Mark." },
      { type: "Passive 1", text: "Attacks penetrate 4% of target's DEF (8% against enemies with Attack Mark)." },
      { type: "Passive 2", text: "Crits vs. Attack Mark have a 25% chance to count 1 hit and restore 30 energy (inactive: 0% boss Crit Rate)." }
    ]
  },
  "Ndoul": {
    displayName: "N'doul",
    adds: 5,
    image: "assets/stages/ndoul.jpg",
    color: "#3b82f6",
    weather: "Sandstorm",
    weatherEffect: null,
    baseStats: { round: 21, atk: "13.7k", def: "25.9k", hp: "1.7B" },
    stageEffect: "Knocks your characters back and significantly reduces the movement speed of unshielded characters.",
    kitNote: "Bosses have -100% Healing Bonus and 0% Crit Rate in detailed stats (no healing / no crits).",
    kit: [
      { type: "Ultimate", text: "For 3s, deals 800% ATK/s to 1 random enemy within 2 tiles of the target; 60% chance to stun for 2s. Interruptible by CC." },
      { type: "Skill (14s CD)", text: "Deals 320% ATK damage. Reduces unshielded targets' energy by 300." },
      { type: "Passive 1", text: "On skill cast, removes all enemies' stealth and gains 3 stacks of Crit Up." },
      { type: "Passive 2", text: "Once per battle at <30% HP, gains a shield equal to 300% ATK for 5s." }
    ]
  },
  "Rubber Soul": {
    displayName: "Rubber Soul",
    adds: 4,
    image: "assets/stages/rubber_soul.jpg",
    color: "#eab308",
    weather: null,
    weatherEffect: null,
    baseStats: { round: 21, atk: "13.3k", def: "25.9k", hp: "1.7B" },
    stageEffect: "Takes greatly reduced damage from melee attacks, but takes significantly increased damage from DoT and ranged attacks.",
    kitNote: "Bosses have -100% Healing Bonus and 0% Crit Rate in detailed stats (healing effects are inactive).",
    kit: [
      { type: "Ultimate", text: "Yellow Temperance hits and incoming melee hits inflict 1 stack of Yellow Temperance. Cast deals 400% DEF damage within 2 tiles and inflicts 1 stack." },
      { type: "Skill", text: "Absorbs and removes all Yellow Temperance stacks within 2 tiles; heals 20% DEF per stack (inactive: -100% Healing Bonus)." },
      { type: "Passive 1", text: "When a unit with Yellow Temperance is defeated, restores 6% max HP (inactive: -100% Healing Bonus)." },
      { type: "Passive 2", text: "When Yellow Temperance deals damage, heals for 30% of damage dealt (inactive: -100% Healing Bonus)." }
    ]
  },
  "Pet Shop": {
    displayName: "Pet Shop",
    adds: 4,
    image: "assets/stages/pet_shop.jpg",
    color: "#06b6d4",
    weather: null,
    weatherEffect: null,
    baseStats: { round: 21, atk: "13.6k", def: "25.9k", hp: "1.7B" },
    stageEffect: "Energy regen rate of all your characters is greatly reduced. In addition, Pet Shop drains energy from its targets whenever it deals damage.",
    kitNote: "Bosses have -100% Healing Bonus and 0% Crit Rate in detailed stats (no healing / no crits).",
    kit: [
      { type: "Ultimate", text: "800% ATK in a 5-tile line; freezes Chilling enemies for 2s. Grants 5 Enhanced basic attacks (300% ATK, 30% splash in 1 tile, +100% ATK vs. Chilling, no energy). Recast resets charges." },
      { type: "Skill (14s CD)", text: "400% ATK in a 2-tile area; inflicts 1 Frostbite stack every 1s for 5s." },
      { type: "Passive 1", text: "Enhanced basic attacks (incl. splash) have a 40% chance to inflict 1 Frostbite stack." },
      { type: "Passive 2", text: "While enhanced, 30% chance/s to inflict Chill + Frostbite on all enemies. Basic/enhanced attacks (incl. splash) deal +20% ATK vs. targets with both." }
    ]
  }
};

export const CHARACTER_CONFIG = {
  "Giorno Giovanna": { roleTag: "Enabler / Support" },
  "Old Joseph": { roleTag: "Enabler / Support" },
  "Jotaro Kujo": { roleTag: "Core DPS" },
  "Young Joseph": { roleTag: "Carry / Scaler" },
  "Prosciutto": { roleTag: "Flex / Utility" },
  "Caesar Zeppeli": { roleTag: "Flex / Utility" },
  "F.F.": { roleTag: "Flex / Utility" },
  "Diavolo": { roleTag: "Flex / DPS" },
  "Bruno Bucciarati": { roleTag: "Core / Flex" },
  "Koichi": { roleTag: "Support / Flex" },
  "Tonio Trendy": { roleTag: "Healer / Flex" }
};

const AVATAR_FILES = {
  "Stroheim": "Rudol von Stroheim.png",
  "Akira": "Akira.png",
  "Anjuro": "Anjuro.png",
  "Avdol": "Avdol.png",
  "Blueford": "Blueford.png",
  "Bruno Bucciarati": "Bruno Bucciarati.png",
  "Caesar Zeppeli": "Caesar.png",
  "Captain Dragon": "Captain Dragon.png",
  "Chaka": "Chaka.png",
  "Cioccolata": "Cioccolata.png",
  "Diavolo": "Diavolo.png",
  "Ermes": "Ermes.png",
  "F.F.": "FF.png",
  "Formaggio": "Formaggio.png",
  "Ghiaccio": "Ghiaccio.png",
  "Giorno Giovanna": "Giorno Giovanna.png",
  "Guido Mista": "Guido Mista.png",
  "Gwess": "Gwess.png",
  "Hol Horse": "Hol Horse.png",
  "Iggy": "Iggy.png",
  "Johngalli A.": "Johngalli A.png",
  "Jotaro Kujo": "Jotaro.png",
  "Kakyoin Noriaki": "Kaykoin.png",
  "Keicho": "Keicho.png",
  "Kenzou": "Kenzou.png",
  "Koichi": "Koichi.png",
  "Lang Rangler": "Lang Rangler.png",
  "Leaky Eye Luca": "Leaky Eye Luca.png",
  "Leona Abbachio": "Leona Abbachio.png",
  "Lisa Lisa": "Lisa lisa.png",
  "Maria": "Maria.png",
  "Mario Zucchero": "Mario Zucchero.png",
  "Melone": "Melone.png",
  "Narancia": "Narancia.png",
  "Ndoul": "Ndoul.png",
  "Old Joseph": "Old Joseph.png",
  "Pesci": "Pesci.png",
  "Pet Shop": "Pet Shop.png",
  "Prosciutto": "Prosciutto.png",
  "Rubber Soul": "Rubber Soul.png",
  "Rudol von Stroheim": "Rudol von Stroheim.png",
  "Sale": "Sale.png",
  "Santviento": "Santviento.png",
  "Secco": "Secco.png",
  "Shigechiyo": "Shigekiyo.png",
  "Speedwagon": "Speedwagon.png",
  "Sports Maxx": "Sportsmaxx.png",
  "Squalo": "Squalo.png",
  "Straizo": "Straizo.png",
  "Tarukus": "Tarukus.png",
  "Tonio Trussardi": "Tonio Trendy.png",
  "Vivano Westwood": "Vivano Westwood.png",
  "Will A. Zeppeli": "Will A Zeppeli.png",
  "Young Joseph": "Young Joseph.png"
};

function resolveRawFile(name) {
  const file = AVATAR_FILES[name] || `${name}.png`;
  return `assets/raw/${encodeURIComponent(file)}`;
}

export function getRawCharacterFallbackPath(name) {
  return resolveRawFile(name);
}

export function getCharacterAvatarPath(name) {
  // Wenn du eigene gecroppte PNGs in assets/avatars/ hast, nutze diesen Pfad;
  // sonst direkt auf assets/raw/ zeigen, damit kein doppelter 404 entsteht.
  return `assets/faces/${name.toLowerCase().replace(/[^a-z0-9]/g, "")}.jpg`;
}

export const ROLES = {
  Assault: ['Vanilla Ice', 'Prosciutto', 'Jotaro Kujo', 'Chaka', 'Lisa Lisa', 'Secco', 'Sportsmaxx', 'Tarukus', 'Vivano Westwood', 'Blueford', 'Leaky Eye Luca'],
  Defense: ['Iggy', 'Ermes', 'Ghiacco', 'Leona Abbachio', 'Stroheim', 'Santviento', 'Rubber Soul'],
  Agility: ['Bruno Bucciarati', 'Diavolo', 'Akira', 'Formaggio', 'Mario Zucchero', 'Melone', 'Ndoul', 'Gwess', 'Squalo', 'Straizo'],
  Ranged: ['Kakyoin Noriaki', 'Caesar Zeppeli', 'F.F.', 'Mista', 'Hol Horse', 'Johngalli A.', 'Keicho', 'Sale'],
  Special: ['Dio', 'Cioccolata', 'Koichi', 'Avdol', 'Captain Dragon', 'Narancia', 'Pet Shop', 'Anjuro', 'Shigechiyo', 'Young Joseph'],
  Support: ['Giorno Giovanna', 'Old Joseph', 'Kenzou', 'Lang Rangler', 'Speedwagon', 'Tonio Trendy', 'Will. A. Zeppeli', 'Maria', 'Pesci'],
};

// team bonuses; id = icon in assets/groups
export const TEAMS = [
 {
  "id": 4,
  "name": "JOJO",
  "min": 2,
  "effect": "Deals 2% more damage.",
  "members": [
   "Young Joseph",
   "Jotaro Kujo",
   "Old Joseph",
   "Giorno Giovanna"
  ]
 },
 {
  "id": 12,
  "name": "Hamon Warrior",
  "min": 3,
  "effect": "Attacks ignore 2% of the target's Defense.",
  "members": [
   "Will. A. Zeppeli",
   "Young Joseph",
   "Caesar Zeppeli",
   "Lisa Lisa",
   "Straizo"
  ]
 },
 {
  "id": 5,
  "name": "The Fate",
  "min": 3,
  "effect": "Damage bonus and damage reduction +2%.",
  "members": [
   "Young Joseph",
   "Jotaro Kujo",
   "Giorno Giovanna",
   "Dio"
  ]
 },
 {
  "id": 2,
  "name": "Tarot Cards",
  "min": 2,
  "effect": "Initial Energy +30.",
  "members": [
   "Jotaro Kujo",
   "Old Joseph",
   "Kakyoin Noriaki",
   "Iggy",
   "Maria",
   "Avdol",
   "Captain Dragon",
   "Hol Horse",
   "Rubber Soul",
   "Dio"
  ]
 },
 {
  "id": 13,
  "name": "Budogaoka High School",
  "min": 2,
  "effect": "Restores 2 more Energy per second.",
  "members": [
   "Koichi",
   "Shigechiyo",
   "Keicho"
  ]
 },
 {
  "id": 9,
  "name": "Bucciarati's Squad",
  "min": 3,
  "effect": "Attack +3%.",
  "members": [
   "Giorno Giovanna",
   "Bruno Bucciarati",
   "Leona Abbachio",
   "Mista",
   "Narancia"
  ]
 },
 {
  "id": 1,
  "name": "The Undead",
  "min": 3,
  "effect": "2% damage reduction when HP is below 50%.",
  "members": [
   "Tarukus",
   "Blueford",
   "Santviento",
   "Straizo",
   "Dio",
   "Vanilla Ice"
  ]
 },
 {
  "id": 3,
  "name": "Stardust Crusaders",
  "min": 3,
  "effect": "Attack +3%.",
  "members": [
   "Jotaro Kujo",
   "Old Joseph",
   "Kakyoin Noriaki",
   "Iggy",
   "Avdol"
  ]
 },
 {
  "id": 8,
  "name": "Hitman Team",
  "min": 3,
  "effect": "Crit Rate +2%.",
  "members": [
   "Prosciutto",
   "Pesci",
   "Ghiacco",
   "Melone",
   "Formaggio",
   "Mario Zucchero",
   "Sale"
  ]
 },
 {
  "id": 10,
  "name": "Bodyguards",
  "min": 3,
  "effect": "Crit Rate +2%.",
  "members": [
   "Diavolo",
   "Squalo",
   "Cioccolata",
   "Secco"
  ]
 },
 {
  "id": 11,
  "name": "The Nine Great Gods",
  "min": 2,
  "effect": "Crit Rate +2%.",
  "members": [
   "Maria",
   "Pet Shop",
   "Ndoul",
   "Chaka"
  ]
 },
 {
  "id": 6,
  "name": "Prisoners",
  "min": 3,
  "effect": "Attack +3%.",
  "members": [
   "Gwess",
   "F.F.",
   "Johngalli A.",
   "Ermes",
   "Kenzou",
   "Lang Rangler",
   "Sportsmaxx"
  ]
 },
 {
  "id": 7,
  "name": "Prison Staff",
  "min": 1,
  "effect": "Defense +3%.",
  "members": [
   "Johngalli A.",
   "Vivano Westwood"
  ]
 },
 {
  "id": 14,
  "name": "Pillar Man",
  "min": 1,
  "effect": "Damage reduction +2%.",
  "members": [
   "Santviento"
  ]
 }
];
