export type HeroRaceRow = {
  people: string;
  heroes: string;
  slug: string;
  note: string;
};

export type CanonClass = {
  name: string;
  stats: string;
  body: string;
};

export type IdeationRow = {
  name: string;
  role: string;
  flavor: string;
};

export type KitSpell = { name: string; effect: string };

export type IdeationKit = {
  name: string;
  aka?: string;
  summary: string[];
  spells: KitSpell[];
  play: string[];
  strengths: string;
  weaknesses: string;
};

export const heroIntro = [
  "The hero is a player-controlled unit that stays with them across battles, even if they die.",
  "Level is permanent across battles. There is one character model at first. The player chooses race, male or female, class, and stats.",
  "In a match the hero buys gear and equips four active spells on QWER, drawn from racial and class pools. That match layer is on the lore page.",
];

export const heroCustomizationNote = [
  "Character Creation is locked as Option A. The screen is titled Hero Customization. A 3D hero stands on a centered dais between two slate-glass panels.",
  "The left panel holds Hero Name, Race, Gender, Class, and Level. The right panel holds Strength, Dexterity, Constitution, Intelligence, Charisma, and Total Stat Points. Save Hero and Back are cyan pill buttons under the dais.",
  "Chrome is silver hairline, cyan aether glow, and violet crystal diamonds on void plate. The locked plate lives on the Interface page.",
];

export const heroStats = [
  "Strength",
  "Dexterity",
  "Constitution",
  "Intelligence",
  "Charisma",
];

export const heroRaces: HeroRaceRow[] = [
  {
    people: "The Covenant",
    heroes: "Seraphim, Fallen One",
    slug: "covenant",
    note: "One base race. Seraphim is the angelic side. Fallen One is the demonic side.",
  },
  {
    people: "The Ascendants",
    heroes: "Ascendant",
    slug: "ascendants",
    note: "Lunar human-monkey hybrids. Four innate Lunar spells in a match.",
  },
  {
    people: "The Astrals",
    heroes: "—",
    slug: "astrals",
    note: "A base race. Not one of the six hero races yet.",
  },
  {
    people: "The Zephyr",
    heroes: "Zepharite",
    slug: "zephyr",
    note: "Zephyr is the people. Zepharite is the spelling on the hero list. Homeland aesthetic and the fourteen-unit roster locked 27 December 2026 as Ochre Star-Sanctuary. Hero models are still in concept design.",
  },
  {
    people: "The Cepharion",
    heroes: "Cepharion",
    slug: "cepharion",
    note: "The people are the Cepharion. Cepharim is the title of the unit-roster filling.",
  },
  {
    people: "The Luminarchs",
    heroes: "Luminarch",
    slug: "luminarchs",
    note: "The hero class also named Luminarch is a separate entry: necrotic, light-vampire, undead summoning. This row is the race.",
  },
];

export const canonClasses: CanonClass[] = [
  {
    name: "Aetherist",
    stats: "Intelligence + Dexterity",
    body: "Manipulates raw aether into potions, rituals, or battlefield constructs.",
  },
  {
    name: "Shadowblade",
    stats: "Dexterity",
    body: "High mobility, stealth, single-target burst. Faction skins vary.",
  },
  {
    name: "Cantor",
    stats: "Charisma + Intelligence",
    body: "Buffs allies and debuffs enemies through song, chant, or cosmic resonance.",
  },
  {
    name: "Warlord",
    stats: "Strength + Charisma",
    body: "Leadership and beast synergy. Leads units into devastating formations.",
  },
  {
    name: "Abyssal Knight",
    stats: "Strength + Constitution",
    body: "High damage, with necromantic or aetheric abilities.",
  },
  {
    name: "Slayer",
    stats: "Strength",
    body: "Anti-giant and anti-monster hero archetype.",
  },
  {
    name: "Moonwarden",
    stats: "Intelligence + Charisma",
    body: "Elemental and lunar control. Can summon or manipulate units.",
  },
  {
    name: "Luminary",
    stats: "Charisma + Constitution",
    body: "Heals and buffs. Light, moonlight, or aetheric healing.",
  },
  {
    name: "Luminarch",
    stats: "Intelligence",
    body: "A class, not the people. Necrotic and light-vampire flavour, with undead summoning.",
  },
  {
    name: "Celestial Monk",
    stats: "Dexterity + Strength",
    body: "Buffs and melee with mystical aether enhancement.",
  },
  {
    name: "Judicator",
    stats: "Constitution + Strength",
    body: "Tanky melee support. Light or moral powers.",
  },
  {
    name: "Priest",
    stats: "Charisma + Intelligence",
    body: "Support through divine or aetheric magic. Faction flavour adjusts the effects.",
  },
  {
    name: "Pyromancer",
    stats: "Intelligence",
    body: "Fire and elemental caster. Faction flavour adjusts the elemental type.",
  },
  {
    name: "Moonstrider",
    stats: "Dexterity + Intelligence",
    body: "Agile and ranged. Nature and lunar spells.",
  },
  {
    name: "Spiritwarden",
    stats: "Intelligence + Charisma",
    body: "Totems, wards, or elemental spirits. Faction flavour changes the summoned units.",
  },
  {
    name: "Summoner",
    stats: "Intelligence",
    body: "Summons minions from the aether.",
  },
  {
    name: "Warden",
    stats: "Strength + Constitution",
    body: "Frontline fighter. Faction flavour adjusts the abilities.",
  },
  {
    name: "Berserker",
    stats: "Strength + Dexterity",
    body: "Wild, aggressive frontline fighter. Rage mechanics.",
  },
  {
    name: "Shadow Dancer",
    stats: "Dexterity",
    body: "Master of evasion and flanking. Avoids damage while dealing precision strikes.",
  },
  {
    name: "Bulwark",
    stats: "Constitution",
    body: "Immovable frontline hero. Absorbs damage for allies and holds chokepoints.",
  },
  {
    name: "Paragon",
    stats: "Charisma",
    body: "Charismatic battlefield leader. Reduces enemy effectiveness and lifts friendly units.",
  },
  {
    name: "Trickster",
    stats: "Dexterity + Charisma",
    body: "Disrupts formations with agility and charm. Harassment and psychological warfare.",
  },
  {
    name: "Paladin",
    stats: "Intelligence + Constitution",
    body: "Frontline hero with moderate spellcasting. Heals allies while staying in melee.",
  },
];

export const ideationCaveats = [
  "This pass is ideation as of 2026-10-17. It is not the class list above, and it is not in code.",
  "Two names are used twice. Aetherwright is both an economic support and an engineer. Arbalist is also headed Arbalest in the detailed kit.",
  "Shadowblade is the roster name. The detailed kit is Darkblade, and Shadowblade is a skill inside that kit.",
  "In the flavour notes, AI-song means the Astrals. Abyssal is a faction skin, not a base race.",
];

export const ideationRoster: IdeationRow[] = [
  {
    name: "Aetherist",
    role: "Rituals and battlefield constructs. Abjurer-like. Intelligence",
    flavor: "Astral, then Ascendant",
  },
  {
    name: "Arbalist",
    role: "Crossbow. Musical star bolts. Dexterity",
    flavor: "Astral",
  },
  {
    name: "Shadowblade",
    role: "High mobility, stealth, single-target burst. Dexterity + Strength, unsettled",
    flavor: "Ascendant, then Luminarch",
  },
  {
    name: "Cantor",
    role: "Song, chant, or cosmic resonance",
    flavor: "Astrals. Ascendant lunar chants. Luminarch gothic aria",
  },
  {
    name: "Warlord",
    role: "Leadership and beast synergy",
    flavor: "Ascendants, Abyssals, Covenant",
  },
  {
    name: "Voidbreaker",
    role: "Enemy corruption or abyssal powers",
    flavor: "Skin changes whether the enemy is demon, abyssal, or celestial",
  },
  {
    name: "Abyssal Knight",
    role: "High damage. Necromantic or aetheric abilities",
    flavor: "Visual and thematic reskin across factions",
  },
  {
    name: "Taintmancer",
    role: "Poison or corruption",
    flavor: "—",
  },
  {
    name: "Drakekin",
    role: "Anti-giant, anti-monster",
    flavor: "Ascendant war ape, Abyssal kraken, Luminarch vampiric strike",
  },
  {
    name: "Moonwarden",
    role: "Elemental and lunar control",
    flavor: "—",
  },
  {
    name: "Aeonmancer",
    role: "Arcane and elemental control",
    flavor: "Fire, ice, lunar, or abyssal",
  },
  {
    name: "Luminary",
    role: "Heals and buffs",
    flavor: "Light, moonlight, or aetheric healing",
  },
  {
    name: "Cryomancer",
    role: "Cold and ice",
    flavor: "Ascendant lunar ice, Luminarch vampiric frost, Astral aetheric chills",
  },
  {
    name: "Phantomist",
    role: "Mind, shadow, or aether manipulation",
    flavor: "Skin changes the effects",
  },
  {
    name: "Luminarch",
    role: "Necrotic, light-vampire flavour",
    flavor: "—",
  },
  {
    name: "Aetherwright",
    role: "Resource, structure, and control support",
    flavor: "Tools or economic magic. Listed again later as an engineer",
  },
  {
    name: "Celestial Monk",
    role: "Buffs and melee",
    flavor: "Ascendant lunar strikes, Luminarch elegance",
  },
  {
    name: "Gravecaller",
    role: "Undead summoning",
    flavor: "Covenant demons, Abyssal horrors, Astral constructs",
  },
  {
    name: "Judicator",
    role: "Tanky melee support",
    flavor: "Aura heals, or corrupts",
  },
  {
    name: "Priest",
    role: "Divine or aetheric support",
    flavor: "Luminarch gothic auras, Covenant blessing, Astral mind buffs",
  },
  {
    name: "Pyromancer",
    role: "Fire and elemental caster",
    flavor: "Skin adjusts the element",
  },
  {
    name: "Moonstrider",
    role: "Agile, ranged, nature and lunar spells",
    flavor: "Skin adjusts spell and attack",
  },
  {
    name: "Aetherrunist",
    role: "Rune-based tactical support",
    flavor: "Rune effects change by faction",
  },
  {
    name: "Aeon Sage",
    role: "Divination. Battlefield information",
    flavor: "Astral visions, Covenant foresight, Ascendant lunar omens",
  },
  {
    name: "Spiritwarden",
    role: "Totems, wards, or elemental spirits",
    flavor: "Summoned units change by faction",
  },
  {
    name: "Summoner",
    role: "Summons minions from the aether",
    flavor: "Luminarch shadows, Abyssal horrors, Ascendant beasts",
  },
  {
    name: "Stalker",
    role: "Stealth, traps, tactical mobility",
    flavor: "Method and look change by faction",
  },
  {
    name: "Aetherwright (engineer)",
    role: "Turrets, traps, battlefield control structures",
    flavor: "Second use of the name",
  },
  {
    name: "Warden",
    role: "Frontline fighter",
    flavor: "Covenant swordsmanship, Ascendant primal, Luminarch finesse",
  },
];

export const ideationKits: IdeationKit[] = [
  {
    name: "Aetherist",
    summary: [
      "Spellcaster. Rituals. Support, crowd control, buffs, and debuffs.",
      "An Ascendant sage travelled to the Astral realm and learned the celestial song. That sage created the class.",
      "Thirteen spells are listed. A class pool in a match holds twelve.",
    ],
    spells: [
      { name: "Astral void", effect: "Slows enemies in a circle." },
      {
        name: "Crescent spear",
        effect:
          "Curved skillshot. Spirals around the user first to gather momentum, which is a tell. Good range, poke, and it pierces.",
      },
      { name: "Celestial chains", effect: "Latch on. An ensnare." },
      { name: "Hallucination", effect: "Illusory enemies." },
      { name: "Moonlit terrain", effect: "Summons small units." },
      {
        name: "Lunar soulmass",
        effect: "Long ritual. Sets a trap of slow-moving homing projectiles.",
      },
      { name: "Haste", effect: "Speeds an ally who passes through the circle." },
      {
        name: "Heal",
        effect: "A circle emanating from the hero. Channel to increase the range.",
      },
      { name: "Lunar war", effect: "A ward. Allies near it gain magic resistance." },
      {
        name: "Darkmoon arc",
        effect:
          "A sweeping glowing sword arc. Reduces enemy magic resistance, up to 4 stacks. Fast, short range, fair mana cost.",
      },
      {
        name: "Conjure celestial",
        effect: "Slow chant. Summons a unit from the Astral race.",
      },
      { name: "Guidance", effect: "Detects traps and invisible enemies." },
      { name: "Orbs", effect: "Orbs in the manner of Ahri's W." },
    ],
    play: [
      "An enemy trips a trap. Block the escape with chains, or with void on E.",
      "Then W sets up orbs, A, Q Darkmoon blade, A, R moonlit spear as the ultimate.",
      "The combo names Darkmoon blade and moonlit spear. The spell list names Darkmoon arc and Crescent spear.",
    ],
    strengths: "Area control, crowd control, enabling others. Terrifying once the ground is prepared.",
    weaknesses: "Cast times. Slow-moving spells. Weak when jumped, away from their territory.",
  },
  {
    name: "Arbalist",
    aka: "Also headed Arbalest",
    summary: [
      "Crossbow wielder. Dexterity. Astral.",
      "The Arbalist comes from a fundamentalist star cult that believes in mathematical precision in the celestial song. Everything that happens is destiny, guided by the harmonies they hear in the aether.",
      "Thirteen spells are listed. A class pool in a match holds twelve.",
    ],
    spells: [
      { name: "Celestial Blast", effect: "Two cheap, thin, quick bolts of star magic." },
      { name: "Radiant draw", effect: "Charged sniper shot." },
      {
        name: "Rift blink",
        effect: "A glitch in spatial location. Short-range mobility for positioning.",
      },
      {
        name: "Starlight shards",
        effect:
          "Bright purple penetrating basic attacks. Pass through an enemy a short distance. Ammunition.",
      },
      {
        name: "Resonant shot",
        effect:
          "Attacking precisely to the rhythm deals enhanced damage. More than one spell may work this way. Some may require different targets.",
      },
      { name: "Astral pulse", effect: "Short range. Pushes enemies back if aimed well." },
      {
        name: "Constellation",
        effect:
          "Traps that form constellations. One trap deals damage. Two snare for 0.5 seconds. Three snare for 1 second.",
      },
      {
        name: "Astral Crescendo",
        effect:
          "Fast, thin, full-map steerable ultimate. Damage scales with distance from the hero.",
      },
      { name: "Roll", effect: "Short roll. Quick displacement." },
      {
        name: "Darkfire",
        effect: "Ignites the weapon briefly. Attacks gain percent-health damage.",
      },
      {
        name: "Starlight Greatsword",
        effect: "A huge blue aether-glass greatsword. Melee swings, and arcs of starbeams.",
      },
      {
        name: "Hook",
        effect: "Grapple to terrain or to heroes. Launches the hero forward.",
      },
      {
        name: "Aetherfire bolts",
        effect: "Hold and release on a precise timing. An explosive bolt.",
      },
    ],
    play: [
      "All in. Blink toward the enemy. Celestial bolts between Darkfire auto-attacks. Finish with the aether-glass greatsword.",
      "Poke. Charged snipes. Hook to escape, or to set up an unexpected snipe. Constellation traps keep distance. Astral Crescendo finishes.",
      "Tank buster. Darkfire autos, resonant shots, constellations for control, the greatsword to finish in melee.",
      "Melt groups. Sharded autos, Aetherfire bolts, rolls to place the shards and the explosives, greatsword arcs for area damage.",
    ],
    strengths: "Ranged damage, poke, tank shred, high damage, mobile.",
    weaknesses: "Fragile. Low mana. Very little utility.",
  },
  {
    name: "Darkblade",
    aka: "The roster row is Shadowblade",
    summary: [
      "High mobility, stealth, single-target burst.",
      "An Ascendant arrived on the shores of the Luminarch homelands and was imprisoned. The Luminarchs forced him into their culture and stole the light from his eyes, making him an honorary luminary commander. Losing his sight drove him mad on the dark side of Ascendant lunar magic. He founded a school of the darkblades and trained them in that style.",
    ],
    spells: [
      { name: "Shadowblade", effect: "Damage increases for a time." },
      { name: "Umbral form", effect: "Become untargetable." },
      { name: "Disguise", effect: "Appearance can change to that of a unit." },
      { name: "Dark cloud", effect: "A small area of visibility cover." },
      { name: "Shadow clone", effect: "A clone in the manner of Zed." },
      { name: "Eclipsing slice", effect: "A V-shaped slice skillshot." },
      {
        name: "Curse",
        effect: "A damage-over-time that spreads to the next enemy if the victim dies.",
      },
      { name: "Spectral step", effect: "Blink across to a shadow." },
      { name: "Gloomslash", effect: "Slash, flip back, slice forward." },
    ],
    play: [
      "Three directions, not one locked kit.",
      "Drain. Dot and drain. Sneak in, apply the dot, steal health, inflict status effects, attack, and leave. Leans Dexterity and Intelligence.",
      "Slash. Jump in. Slash combos and basic attacks take one enemy down. Dexterity and Strength.",
      "Sabotage. Sneak in. Sleight of hand, traps, illusion, displacement, stealing resources and experience, disabling, disarming.",
    ],
    strengths: "High burst. Disrupts enemies with chaos.",
    weaknesses: "High skill requirement. Fragile. Poor at clearing waves of units.",
  },
];
