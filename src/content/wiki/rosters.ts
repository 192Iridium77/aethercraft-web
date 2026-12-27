import type { Unit } from "./units";
import { zephariteLock } from "./zepharite";

export const unitLadder: {
  order: number;
  slot: string;
  building: string;
}[] = [
  {
    order: 1,
    slot: "Small soldier",
    building: "Barracks. Militia is this slot in the current slice",
  },
  {
    order: 2,
    slot: "Small builder",
    building: "Homebase / Command Hall. Artisans are this slot in the current slice",
  },
  {
    order: 3,
    slot: "Small flying unit",
    building: "Aerie / Launchpad, the basic flying scout",
  },
  { order: 4, slot: "Basic ranged unit", building: "Range Hall" },
  {
    order: 5,
    slot: "Mid-sized ground monster",
    building: "Beast Forge / Monstrosity Lair",
  },
  {
    order: 6,
    slot: "Healer / support, pre-epic",
    building: "Arcane Academy",
  },
  { order: 7, slot: "Siege ground unit", building: "Workshop / Foundry" },
  { order: 8, slot: "Mid-sized flying monster", building: "Not assigned yet" },
  { order: 9, slot: "Spellcaster", building: "Arcane Academy" },
  { order: 10, slot: "Summoner", building: "Sanctum of Shadows" },
  { order: 11, slot: "Stealth / infiltration", building: "Sanctum of Shadows" },
  {
    order: 12,
    slot: "Unique large monster",
    building: "Beast Forge / Monstrosity Lair",
  },
  { order: 13, slot: "Huge flying monster", building: "Not assigned yet" },
  { order: 14, slot: "Epic unit", building: "Not assigned yet" },
];

export const ladderNotes = [
  "Each race fills these fourteen slots with its own units. A building is named only where the shared roster already assigns the role.",
  "The mid-sized ground monster is drawn from a mythological idea and is somewhat unique to the race. It can be ranged, an assassin, a tank, or another role in that spread.",
  "The epic unit is like the queen in chess. It could slot at tier 5 or tier 6.",
  "A further unit was only partly specified. It could slot at tier 5 or tier 6. The one written note is that it calls in temporary lesser angels. The other notes were blank, so it is not a roster entry.",
];

export const unwrittenRosters: { slug: string; name: string; note: string }[] = [
  {
    slug: "ascendants",
    name: "The Ascendants",
    note: "Identity and lunar magic are canon. The fourteen ladder slots have no unit names yet.",
  },
];

const artSlot = (name: string): NonNullable<Unit["artSlots"]> => [
  {
    label: name,
    note: "Screenshot or concept still. Nothing for this unit is on disk yet.",
  },
];

function designUnit(
  input: Pick<Unit, "slug" | "name" | "race" | "slot" | "tagline" | "howItWorks"> & {
    ladder: number;
    gallery?: Unit["gallery"];
    artSlots?: Unit["artSlots"];
  },
): Unit {
  return {
    slug: input.slug,
    name: input.name,
    race: input.race,
    slot: input.slot,
    ladder: input.ladder,
    status: "design",
    tagline: input.tagline,
    howItWorks: input.howItWorks,
    gallery: input.gallery,
    artSlots: input.gallery?.length ? input.artSlots : artSlot(input.name),
  };
}

export const astralUnits: Unit[] = [
  designUnit({
    slug: "luminar-blades",
    name: "Luminar Blades",
    race: "astrals",
    ladder: 1,
    slot: "Small soldier",
    tagline: "Dual-wield short energy sabers. Acrobatic slashes leave trails of starlight.",
    howItWorks: [
      "Fills the small-soldier slot. Dual short energy sabers, acrobatic slashes, and starlight trails left in the cut.",
    ],
  }),
  designUnit({
    slug: "harmonic-artisan",
    name: "Harmonic Artisan",
    race: "astrals",
    ladder: 2,
    slot: "Small builder",
    tagline: "Builder. Tuning-fork tools resonate matter into place.",
    howItWorks: [
      "Fills the small-builder slot from the Homebase line. Buildings go up by resonance, not by hammering a frame together.",
    ],
  }),
  designUnit({
    slug: "nebula-sprite",
    name: "Nebula Sprite",
    race: "astrals",
    ladder: 3,
    slot: "Small flying unit",
    tagline: "Tiny flier. Stardust trails slow enemies.",
    howItWorks: [
      "Fills the basic flying scout slot. The trail is the weapon: stardust left behind slows whoever crosses it.",
    ],
  }),
  designUnit({
    slug: "resonant-fusilier",
    name: "Resonant Fusilier",
    race: "astrals",
    ladder: 4,
    slot: "Basic ranged unit",
    tagline: "Shoulder-mounted resonance cannon that disrupts armour.",
    howItWorks: [
      "Fills the basic ranged slot. The shot is a resonance cannon on the shoulder. It disrupts enemy armour rather than simply punching a hole.",
    ],
  }),
  designUnit({
    slug: "cadence-stalker",
    name: "Cadence Stalker",
    race: "astrals",
    ladder: 5,
    slot: "Mid-sized ground monster",
    tagline: "Panther-like construct. Syncopated bursts disrupt formations.",
    howItWorks: [
      "Panther-like construct with shimmering starlight fur. Strikes in syncopated bursts that break an enemy formation's timing.",
    ],
  }),
  designUnit({
    slug: "chordweaver",
    name: "Chordweaver",
    race: "astrals",
    ladder: 6,
    slot: "Healer / support",
    tagline: "Harp-frame support. Luminous chords restore allies and dispel harmful effects.",
    howItWorks: [
      "Wields a harp-like frame. Luminous chords restore allies and dispel harmful effects.",
    ],
  }),
  designUnit({
    slug: "bassline-crawler",
    name: "Bassline Crawler",
    race: "astrals",
    ladder: 7,
    slot: "Siege ground unit",
    tagline: "Slow mechanical insect. A resonator tower shakes fortifications apart.",
    howItWorks: [
      "Slow mechanical insect carrying a massive resonator tower. Bass pulses shake fortifications apart.",
    ],
  }),
  designUnit({
    slug: "crescendo-wing",
    name: "Crescendo Wing",
    race: "astrals",
    ladder: 8,
    slot: "Mid-sized flying monster",
    tagline: "Fiery feathered flier. Wingbeats build to an explosive soundburst.",
    howItWorks: [
      "A fiery, feathered flier. Wingbeats release building waves of energy and climax in an explosive soundburst.",
    ],
  }),
  designUnit({
    slug: "aeolian-oracle",
    name: "Aeolian Oracle",
    race: "astrals",
    ladder: 9,
    slot: "Spellcaster",
    tagline: "Crowned mage. Spells in shifting tonal patterns, cast through the Fugue Codex.",
    howItWorks: [
      "Crowned mage cloaked in drifting scales of light. Weaves spells in shifting tonal patterns.",
      "The Fugue Codex is this mage's levitating tome of living sheet music, not its own numbered unit. It hurls notes like meteors, each chord more complex than the last.",
    ],
  }),
  designUnit({
    slug: "overture-gate",
    name: "Overture Gate",
    race: "astrals",
    ladder: 10,
    slot: "Summoner",
    tagline: "Portal of swirling chords. Spectral performers attack in perfect time.",
    howItWorks: [
      "Opens a portal of swirling chords. Spectral performers stride out, each attack in perfect time.",
    ],
  }),
  designUnit({
    slug: "silent-note",
    name: "Silent Note",
    race: "astrals",
    ladder: 11,
    slot: "Stealth / infiltration",
    tagline: "Hooded assassin. Phases between beats, strikes unseen, vanishes in the rests.",
    howItWorks: [
      "A hooded figure who phases between beats of sound, strikes unseen, and vanishes in the rests.",
    ],
  }),
  designUnit({
    slug: "octave-serpent",
    name: "Octave Serpent",
    race: "astrals",
    ladder: 12,
    slot: "Unique large monster",
    tagline: "Colossal serpent of prismatic soundwaves. Coils and releases harmonic shockwaves.",
    howItWorks: [
      "A colossal serpent of prismatic soundwaves. It coils and releases harmonic shockwaves.",
    ],
  }),
  designUnit({
    slug: "harmonic-devourer",
    name: "Harmonic Devourer",
    race: "astrals",
    ladder: 13,
    slot: "Huge flying monster",
    tagline: "Feeds on fallen units and turns their essence into bursts of resonating energy.",
    howItWorks: [
      "Feeds on fallen units and transforms their essence into bursts of pure, resonating energy.",
      "It is number 13 on the Astral filling, which is the huge-flying slot on the shared ladder. The written description does not say that it flies.",
      "The study on disk is a concept painting. It is not an in-engine screenshot.",
    ],
    gallery: [
      {
        src: "/Astrals/HarmonicDevourer.jpg",
        alt: "Harmonic Devourer concept, a crowned resonant construct over a circular dais",
        caption: "Concept on disk. Not an in-engine screenshot.",
      },
    ],
  }),
  designUnit({
    slug: "maestros-apex",
    name: "Maestro's Apex",
    race: "astrals",
    ladder: 14,
    slot: "Epic unit",
    tagline: "A towering conductor-warrior. Orchestrates solar storms and rallies allies on the beat.",
    howItWorks: [
      "A towering humanoid conductor-warrior wreathed in radiant energy. Orchestrates solar storms and rallies allies with perfectly timed commands.",
      "Harmonia Prime, the winged conductor study under Astrals, is on the race page. It is not locked as this unit.",
    ],
  }),
];

export const cepharionUnits: Unit[] = [
  designUnit({
    slug: "abyssknight-whelp",
    name: "Abyssknight Whelp",
    race: "cepharion",
    ladder: 1,
    slot: "Small soldier",
    tagline: "Juvenile Cepharion in barnacle-crusted bronze, lunging with jagged shortblades.",
    howItWorks: [
      "Armored in barnacle-crusted bronze. These juvenile Cepharion wield jagged bronze shortblades and charge with unnerving, eel-like lunges.",
    ],
  }),
  designUnit({
    slug: "pearlspinner",
    name: "Pearlspinner",
    race: "cepharion",
    ladder: 2,
    slot: "Small builder",
    tagline: "Small humanoid. Shoulder tentacles spin resin threads that bind materials.",
    howItWorks: [
      "Small humanoid. Transparent tentacles from the shoulders spin resin threads that bind materials together.",
    ],
  }),
  designUnit({
    slug: "jetfin-scout",
    name: "Jetfin Scout",
    race: "cepharion",
    ladder: 3,
    slot: "Small flying unit",
    tagline: "Humanoid gliding squid. Fin-like wings, propelled by bursts of water vapor.",
    howItWorks: [
      "Humanoid gliding squid with fin-like wings, propelled by bursts of water vapor.",
    ],
  }),
  designUnit({
    slug: "nerite-boltspitter",
    name: "Nerite Boltspitter",
    race: "cepharion",
    ladder: 4,
    slot: "Basic ranged unit",
    tagline: "Nautilus-shell archer. Crystallized salt shards at extreme velocity.",
    howItWorks: [
      "Nautilus-shell archer. Fires crystallized salt shards at extreme velocity.",
    ],
  }),
  designUnit({
    slug: "charybdis-spawn",
    name: "Charybdis Spawn",
    race: "cepharion",
    ladder: 5,
    slot: "Mid-sized ground monster",
    tagline: "Tentacled behemoth with a vortex-generating maw.",
    howItWorks: [
      "Tentacled behemoth with a vortex-generating maw. The attack is a ranged water-vacuum.",
    ],
  }),
  designUnit({
    slug: "brine-sibyl",
    name: "Brine-Sibyl",
    race: "cepharion",
    ladder: 6,
    slot: "Healer / support",
    tagline: "Cloaked oracle. A sphere of seawater holds ancient micro-deities.",
    howItWorks: [
      "Cloaked oracle. Carries a sphere of seawater that holds ancient micro-deities. They mend wounds and purge curses.",
    ],
  }),
  designUnit({
    slug: "bathysphere-ram",
    name: "Bathysphere Ram",
    race: "cepharion",
    ladder: 7,
    slot: "Siege ground unit",
    tagline: "Living siege engine. An armored squid inside a temple-like iron sphere.",
    howItWorks: [
      "Living siege engine. A massive armored squid encased in a reinforced, temple-like iron sphere, which it slams into enemy walls.",
    ],
  }),
  designUnit({
    slug: "skykraken-hatchling",
    name: "Skykraken Hatchling",
    race: "cepharion",
    ladder: 8,
    slot: "Mid-sized flying monster",
    tagline: "Juvenile kraken adapted for aerial gliding on membranous fins.",
    howItWorks: [
      "Juvenile kraken adapted for aerial gliding on membranous fins.",
      "The painting on disk reads as a full sky kraken over a storm coast, larger than a hatchling. It is a concept, not a screenshot of this slot.",
    ],
    gallery: [
      {
        src: "/Cepharim/SkyKraken.jpg",
        alt: "Sky kraken concept, a winged squid over a lightning storm and a drowned city",
        caption: "Concept on disk. The roster slot is the hatchling; this study reads larger.",
      },
    ],
    artSlots: [
      {
        label: "Skykraken Hatchling",
        note: "Still needed at hatchling scale. The storm painting is a concept, not this body.",
      },
    ],
  }),
  designUnit({
    slug: "cyclotent",
    name: "Cyclotent",
    race: "cepharion",
    ladder: 9,
    slot: "Spellcaster",
    tagline: "A single massive runed eye. Tidal and enslavement spells.",
    howItWorks: [
      "A human with a single massive, runed eye. Casts tidal and enslavement spells.",
    ],
  }),
  designUnit({
    slug: "drowned-choir",
    name: "Drowned Choir",
    race: "cepharion",
    ladder: 10,
    slot: "Summoner",
    tagline: "Three spectral sirens bound in black kelp. Their singing summons leviathans.",
    howItWorks: [
      "A trio of spectral sirens bound by chains of black kelp. Their singing summons spectral leviathans.",
    ],
  }),
  designUnit({
    slug: "shadowcurrent",
    name: "Shadowcurrent",
    race: "cepharion",
    ladder: 11,
    slot: "Stealth / infiltration",
    tagline: "Camouflaged tentacle-stalker. Drifts silently inside enemy lines.",
    howItWorks: [
      "Camouflaged tentacle-stalker. Drifts silently inside enemy lines.",
    ],
  }),
  designUnit({
    slug: "atlas-abyssborn",
    name: "Atlas Abyssborn",
    race: "cepharion",
    ladder: 12,
    slot: "Unique large monster",
    tagline: "Titanic humanoid. The Pillar of the Sea is both weapon and myth.",
    howItWorks: [
      "Titanic humanoid. Holds the Pillar of the Sea, a coral-encrusted column used as a weapon, said to hold up the ocean's roof.",
    ],
  }),
  designUnit({
    slug: "aetherosquid",
    name: "Aetherosquid",
    race: "cepharion",
    ladder: 13,
    slot: "Huge flying monster",
    tagline: "Six-winged angelic squid, corrupted. Glides between dimensions as it attacks.",
    howItWorks: [
      "Six-winged angelic squid, corrupted. Glows with abyssal runes and glides between dimensions as it attacks.",
    ],
  }),
  designUnit({
    slug: "poseidons-betrayer",
    name: "Poseidon's Betrayer",
    race: "cepharion",
    ladder: 14,
    slot: "Epic unit",
    tagline: "The ancient squid god's chosen champion, in golden armor with the Trident of Ruin.",
    howItWorks: [
      "The ancient squid god's chosen champion. Wrapped in golden armor and wielding the Trident of Ruin.",
    ],
  }),
];

export const luminarchUnits: Unit[] = [
  designUnit({
    slug: "gloomblade-initiate",
    name: "Gloomblade Initiate",
    race: "luminarchs",
    ladder: 1,
    slot: "Small soldier",
    tagline: "Light-siphoning foot soldier. A moonlight blade that dims as it strikes.",
    howItWorks: [
      "Light-siphoning foot soldier. A thin, obsidian-skinned warrior wielding a blade made from captured moonlight, which dims as it strikes.",
    ],
  }),
  designUnit({
    slug: "mirrorwright",
    name: "Mirrorwright",
    race: "luminarchs",
    ladder: 2,
    slot: "Small builder",
    tagline: "Plants obsidian mirrors that drink the light until a structure forms.",
    howItWorks: [
      "Crafts buildings by planting obsidian mirrors that drink the environment's light until a structure forms.",
    ],
  }),
  designUnit({
    slug: "starved-harrier",
    name: "Starved Harrier",
    race: "luminarchs",
    ladder: 3,
    slot: "Small flying unit",
    tagline: "Raven-like flyer with crystalline talons. Drains wards and carries them home.",
    howItWorks: [
      "Raven-like flyer with crystalline talons. Drains magical wards and carries them back.",
    ],
  }),
  designUnit({
    slug: "shardcaster",
    name: "Shardcaster",
    race: "luminarchs",
    ladder: 4,
    slot: "Basic ranged unit",
    tagline: "Jagged obsidian shards that store stolen glow and burst into pale light.",
    howItWorks: [
      "Fires jagged obsidian shards that store stolen glow. The shards explode in bursts of pale light.",
    ],
  }),
  designUnit({
    slug: "chiaroscuro-behemoth",
    name: "Chiaroscuro Behemoth",
    race: "luminarchs",
    ladder: 5,
    slot: "Mid-sized ground monster",
    tagline: "Obsidian tank. Absorbs light-based attacks and returns them as shadow.",
    howItWorks: [
      "Tank. A hulking obsidian beast whose skin absorbs light-based attacks and redirects them into bursts of shadow.",
    ],
  }),
  designUnit({
    slug: "reliquary-bearer",
    name: "Reliquary Bearer",
    race: "luminarchs",
    ladder: 6,
    slot: "Healer / support",
    tagline: "A crystal reliquary stores light and gives it back as healing radiance.",
    howItWorks: [
      "Carries a crystal reliquary that stores light. Redistributes it as healing radiance to chosen units.",
    ],
  }),
  designUnit({
    slug: "obsidian-colossus",
    name: "Obsidian Colossus",
    race: "luminarchs",
    ladder: 7,
    slot: "Siege ground unit",
    tagline: "A lumbering construct. Its chest mirror drinks sunlight and fires it into walls.",
    howItWorks: [
      "A lumbering construct. Its chest is a mirror that absorbs sunlight and fires it back as beams that shatter walls.",
    ],
  }),
  designUnit({
    slug: "cindermoth",
    name: "Cindermoth",
    race: "luminarchs",
    ladder: 8,
    slot: "Mid-sized flying monster",
    tagline: "Great obsidian moth. Puts out fire arrows and catapult flames.",
    howItWorks: [
      "Great obsidian moth. Extinguishes fire arrows and catapult flames, leaving defenders blind.",
    ],
  }),
  designUnit({
    slug: "glass-seer",
    name: "Glass Seer",
    race: "luminarchs",
    ladder: 9,
    slot: "Spellcaster",
    tagline: "Controls fields of fractured light. Bends shots and dazzles with inverted halos.",
    howItWorks: [
      "Controls fields of fractured light. Bends projectiles and dazzles enemies with inverted halos.",
    ],
  }),
  designUnit({
    slug: "eidolon-binder",
    name: "Eidolon Binder",
    race: "luminarchs",
    ladder: 10,
    slot: "Summoner",
    tagline: "Summons star-wraiths bound inside dim crystals.",
    howItWorks: [
      "Summons star-wraiths bound inside dim crystals. Their forms flicker like faint constellations.",
    ],
  }),
  designUnit({
    slug: "shade-stalker",
    name: "Shade Stalker",
    race: "luminarchs",
    ladder: 11,
    slot: "Stealth / infiltration",
    tagline: "A ripple in the dark. Blades drain stamina.",
    howItWorks: [
      "Appears as a ripple in the dark. Blades drain stamina from enemies.",
    ],
  }),
  designUnit({
    slug: "ereshkigals-warden",
    name: "Ereshkigal's Warden",
    race: "luminarchs",
    ladder: 12,
    slot: "Unique large monster",
    tagline: "Colossal humanoid in crystal chains. Drains sunlight like a black hole tethered to the earth.",
    howItWorks: [
      "Colossal humanoid bound in chains of crystal. Drains sunlight like a black hole tethered to the earth.",
    ],
  }),
  designUnit({
    slug: "night-eclipse-dragon",
    name: "Night Eclipse Dragon",
    race: "luminarchs",
    ladder: 13,
    slot: "Huge flying monster",
    tagline: "Wings blot the sun. Breathes a cone of dimming starlight.",
    howItWorks: [
      "A dragon whose wings blot the sun. Breathes a cone of dimming starlight.",
    ],
  }),
  designUnit({
    slug: "umbral-hierophant",
    name: "The Umbral Hierophant",
    race: "luminarchs",
    ladder: 14,
    slot: "Epic unit",
    tagline: "Priest-queen of twilight. Every enemy death strengthens her dusk.",
    howItWorks: [
      "The supreme priest-queen of twilight. A humanoid radiant-dark figure who channels entire battlefields into dusk. Every enemy death strengthens her aura.",
    ],
  }),
];

export const zephariteUnits: Unit[] = zephariteLock.roster.map((unit) =>
  designUnit({
    slug: unit.slug,
    name: unit.name,
    race: "zephyr",
    ladder: unit.ladder,
    slot: unit.slot,
    tagline:
      unit.tagline ??
      `Locked ${zephariteLock.lockedOn}. Fills the ${unit.slot.toLowerCase()} slot. No further description is written.`,
    howItWorks: unit.howItWorks ?? [
      `Matt Martin locked this name on ${zephariteLock.lockedOn} as Zepharite ladder slot ${unit.ladder}: ${unit.slot}.`,
      "The unit uses the locked Ochre Star-Sanctuary palette and the Zepharite unit direction: weathered red-ochre stone, leather, and mineral tones, with glowing cyan Aether veins and wind-carved celestial motifs.",
      "No cost, stats, abilities, or still are written. Do not invent them from the name.",
    ],
  }),
);
