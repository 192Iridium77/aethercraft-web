import { zephariteLock } from "./zepharite";

export type RaceSlug =
  | "covenant"
  | "ascendants"
  | "astrals"
  | "zephyr"
  | "cepharion"
  | "luminarchs";

export type RacePaletteToken = {
  name: string;
  hex: string;
};

export type Race = {
  slug: RaceSlug;
  name: string;
  tagline: string;
  heroList: string;
  status: "deep" | "stub" | "open";
  roster: "written" | "unwritten";
  splash?: string;
  portrait?: string;
  portraitCaption?: string;
  summary: string[];
  subraces?: { name: string; body: string }[];
  sections?: { title: string; body: string[] }[];
  palette?: RacePaletteToken[];
  gallery?: { src: string; alt: string; caption?: string }[];
  artSlots?: { label: string; note?: string }[];
  heroOptions?: { src: string; alt: string; caption?: string }[];
  unitSlugs?: string[];
};

export const races: Race[] = [
  {
    slug: "covenant",
    name: "The Covenant",
    tagline:
      "A futuristic warring nation bound by a divine contract. Sin turns them into demons. Virtue turns them into angels.",
    heroList: "Seraphim, Fallen One",
    status: "deep",
    roster: "written",
    splash:
      "/Covenant/Lucid_Realism_Ultra_high_quality_panoramic_race_splash_artwork_1_19eb26ac-fe58-454a-86eb-7afd90bdfb7c.jpg",
    portrait: "/CovenantDemon.png",
    portraitCaption: "Demonic portrait study",
    summary: [
      "Units are inspired by biblical entities and Paradise Lost. The philosophies are inspired by C. S. Lewis.",
      "The split keeps them in constant internal conflict. Were they not split, they would be immensely powerful.",
      "They do not know why the covenant came to be, or when. That ignorance is filed under forbidden rituals.",
    ],
    subraces: [
      {
        name: "Legion",
        body: "The neutral silver core of the nation on the battlefield — Roman legion massing crossed with brutalist metal. Shared building meshes start here before angelic or demonic bolt-ons.",
      },
      {
        name: "Angels (Seraphim)",
        body: "Virtue hardens the body toward light. They worship obedience and faith, fear becoming demons, and call aether down by prayer — believing God asserts their will through them.",
      },
      {
        name: "Demons (Fallen One)",
        body: "Sin hardens the body toward horn and fire. They worship suffering and power, fear weakness or irrelevance, and spend aether on torture, chaos, and deception.",
      },
    ],
    sections: [
      {
        title: "Wants",
        body: [
          "They want a lost unity restored. Before forms hardened into angel and demon, before contracts calcified, the race longs to be whole again. Light and dark reconciled. They do not know how dangerous that reconciliation is.",
          "The brothers embody this desire physically. That is why they terrify institutions. Who the brothers are is not yet named.",
          "They also want control of judgement itself. They are subject to moral judgement, and they do not control it. Judgement changes their bodies permanently.",
        ],
      },
      {
        title: "Fear & worship",
        body: [
          "Angels fear becoming demons. Demons fear being weak, or unimportant.",
          "Angels worship obedience and faith. Demons worship suffering and power.",
        ],
      },
      {
        title: "Names & magic",
        body: [
          "Names should be overtly biblical: Michael, Gabriel, Adam, Noah, Jonah, Gideon, Abraham. When they turn evil, they start to forget their name.",
          "Angel spells require chanting scriptures, symbolic acts, and manifestation. Demon spells require sacrifice, pain, and negative emotion.",
          "The angels' school trains Paladins. The demons' school trains Warlocks.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Off the battlefield: vast gothic and baroque cathedrals — domes, flying buttresses, ornate stone. Walls started and not finished: towering, impressive.",
          "On the battlefield: one neutral silver mesh per building, with angelic (halos, refracted light) and demonic (bone, chain, magma) material variants.",
        ],
      },
    ],
    heroOptions: [
      {
        src: "/wiki/images/covenant/angels/heroes/seraphim-hero-male-1.jpg",
        alt: "Seraphim hero option, male, heavy plate and azure shield",
        caption: "Male 1 — plate, broad wings, azure shield",
      },
      {
        src: "/wiki/images/covenant/angels/heroes/seraphim-hero-male-2.jpg",
        alt: "Seraphim hero option, male, glass wings and open hands",
        caption: "Male 2 — vestments, glass wings, chant",
      },
      {
        src: "/wiki/images/covenant/angels/heroes/seraphim-hero-male-3.jpg",
        alt: "Seraphim hero option, male, spear and short wings",
        caption: "Male 3 — half-plate, spear, short wings",
      },
      {
        src: "/wiki/images/covenant/angels/heroes/seraphim-hero-female-1.jpg",
        alt: "Seraphim hero option, female, tall plate and a blade of light",
        caption: "Female 1 — tall plate, light blade",
      },
      {
        src: "/wiki/images/covenant/angels/heroes/seraphim-hero-female-2.jpg",
        alt: "Seraphim hero option, female, white robes and six small wings",
        caption: "Female 2 — robes, six glass wings",
      },
      {
        src: "/wiki/images/covenant/angels/heroes/seraphim-hero-female-3.jpg",
        alt: "Seraphim hero option, female, light mail and a spear",
        caption: "Female 3 — mail, folded wings, spear",
      },
    ],
    gallery: [
      {
        src: "/wiki/units/mauler-alert.png",
        alt: "Mauler",
        caption: "Mauler",
      },
      {
        src: "/wiki/images/covenant/demons/buildings/oath-forge-bastion.jpg",
        alt: "Oath-Forge Bastion concept",
        caption: "Oath-Forge Bastion (demonic concept)",
      },
      {
        src: "/wiki/images/covenant/legion/buildings/legion-drill-hall.jpg",
        alt: "Legion Drill Hall concept",
        caption: "Legion Drill Hall (neutral concept)",
      },
    ],
    unitSlugs: [
      "militia",
      "artisan",
      "mauler",
      "harpy",
      "dawnbow",
      "aureate",
      "silverwing",
    ],
  },
  {
    slug: "ascendants",
    name: "The Ascendants",
    tagline:
      "Lunar-themed human-monkey hybrids. Crescent magic, and a giant ape transformation.",
    heroList: "Ascendant",
    status: "open",
    roster: "unwritten",
    splash:
      "/Ascendants/Lucid_Realism_Vast_moonlit_battlefield_viewed_from_an_elevated_3_e80d9e9e-5a38-47e8-9c13-312b425620e6.jpg",
    portrait: "/LotusPriestess.png",
    portraitCaption:
      "Portrait study filed with the Ascendants. Not a named roster unit.",
    summary: [
      "Mythological Chinese influences. Their magic is crescent and lunar. They have a giant ape transformation.",
      "In a match they have four innate Lunar spells, plus class spells to choose from. Pyromancy is the worked example: about eight spells in that pool.",
      "They use aether to elevate consciousness, in the manner of Zen practice, and to make psychic attacks. On the hero list this people is the Ascendant race.",
    ],
    sections: [
      {
        title: "Aether",
        body: [
          "Where the Covenant spends aether on moral ends, the Ascendants spend it on mind. Elevation of consciousness, and psychic attack, are the same fuel.",
          "The four Lunar spells are racial. They sit under the class pool the player equips on QWER. See Heroes for the class list, and Lore for how a match spends aether.",
        ],
      },
      {
        title: "Roster",
        body: [
          "The shared ladder has fourteen slots. None of them have Ascendant names yet. Do not invent a roster from the portrait or the moonlit splash.",
          "Leonardo collection sprites on this page are concept studies. Their file names are not a written roster.",
        ],
      },
    ],
  },
  {
    slug: "astrals",
    name: "The Astrals",
    tagline: "Star-themed winged people. They channel star magic through music.",
    heroList: "—",
    status: "deep",
    roster: "written",
    splash:
      "/Astrals/Lucid_Realism_Epic_RTS_race_splash_background_ornate_rococofut_5_97ff81e9-e4db-40ed-a830-f8f4d4622e2c.jpg",
    portrait: "/AstralMage.png",
    portraitCaption:
      "Winged mage study on disk. Not locked to the Aeolian Oracle.",
    summary: [
      "The inspiration is Egyptian mythology, kept subtle. The look is not Egyptian.",
      "They are technologists, and what they do is indistinguishable from magic. They call aether by song and use it to control machines.",
      "An ancient AI, thought long extinct, is the source of their power. It uses aether to subtly influence the universe.",
    ],
    sections: [
      {
        title: "Hero list",
        body: [
          "Astrals are one of the six base races. They are not one of the six hero races yet. Seraphim, Fallen One, Ascendant, Luminarch, Cepharion, and Zepharite are the hero list. Astrals are absent from it.",
        ],
      },
      {
        title: "Aether",
        body: [
          "Song is how they call aether down. Machines are what they spend it on. The extinct AI is not a separate faction. It is the source of this people's power, and it spends aether to influence the universe.",
        ],
      },
      {
        title: "Roster",
        body: [
          "Fourteen units fill the shared ladder, from Luminar Blades to Maestro's Apex. The Fugue Codex is the Aeolian Oracle's levitating tome, not its own numbered unit.",
          "Harmonia Prime, below, is an on-disk conductor study. It is not locked as Maestro's Apex.",
        ],
      },
    ],
    gallery: [
      {
        src: "/Astrals/astrals-splash-palette.jpg",
        alt: "Astral city of glass domes above a cloud sea, with winged figures in flight",
        caption: "City of glass domes. Splash study on disk.",
      },
      {
        src: "/Astrals/HarmoniaPrime.jpg",
        alt: "Harmonia Prime, a winged conductor in gold and black on a floating dais",
        caption: "Harmonia Prime. Not locked to a roster slot.",
      },
      {
        src: "/Astrals/HarmonicDevourer.jpg",
        alt: "Harmonic Devourer concept, a crowned resonant construct",
        caption: "Harmonic Devourer concept",
      },
    ],
    unitSlugs: [
      "luminar-blades",
      "harmonic-artisan",
      "nebula-sprite",
      "resonant-fusilier",
      "cadence-stalker",
      "chordweaver",
      "bassline-crawler",
      "crescendo-wing",
      "aeolian-oracle",
      "overture-gate",
      "silent-note",
      "octave-serpent",
      "harmonic-devourer",
      "maestros-apex",
    ],
  },
  {
    slug: "zephyr",
    name: "The Zephyr",
    tagline:
      "Weather-themed, bird-like sky people. Homeland and unit aesthetic locked as Ochre Star-Sanctuary.",
    heroList: "Zepharite",
    status: "deep",
    roster: "written",
    splash:
      "/wiki/images/leonardo/zephyr/00-winged-race-aboriginal-dot-painting-aesthetic-w-3.jpg",
    summary: [
      "Weather, bird-like bodies, a sky people, and a Greek-inspired name remain the written identity. On the hero list this people is the Zepharite race. Zephyr is the people. Zepharite is the spelling on that list.",
      ...zephariteLock.summary,
      "A race splash study is on disk from the Leonardo collection. The locked homeland plates are named below. Those source files are not yet copied into public/. The fourteen unit names are locked. No portrait, unit stills, or building filling is on disk yet.",
    ],
    sections: [
      {
        title: "Homeland lock",
        body: [
          `Locked by ${zephariteLock.lockedBy} on ${zephariteLock.lockedOn}. Primary homeland and unit palette: ${zephariteLock.primaryName}. Source plate: ${zephariteLock.primarySource}.`,
          zephariteLock.plates[0].body,
        ],
      },
      {
        title: "Regional and time-of-day biomes",
        body: [
          `${zephariteLock.plates[1].name} (${zephariteLock.plates[1].source}): ${zephariteLock.plates[1].body}`,
          `${zephariteLock.plates[2].name} (${zephariteLock.plates[2].source}): ${zephariteLock.plates[2].body}`,
          "These two plates stay secondary. They do not replace Ochre Star-Sanctuary as the primary aesthetic or the unit colour palette.",
        ],
      },
      {
        title: "Units and architecture",
        body: [
          "Australian Aboriginal and Dreaming-inspired mythologies fused with AetherCraft's ethereal celestial science-fiction fantasy. Weathered red-ochre stone, leather, and mineral tones, accented with glowing cyan Aether veins and wind-carved celestial motifs.",
          "No generic Western medieval armour. Designs and glyphs stay original and respectful. The fourteen unit names are locked. Hero models remain in concept design. Do not invent a spell list, building names, costs, or unit abilities from this lock.",
        ],
      },
      {
        title: "Roster",
        body: [
          "Matt Martin locked all fourteen shared-ladder units on 27 December 2026, with the Ochre Star-Sanctuary homeland aesthetic. Dust-Devil Harebound through Serpent Avatar fill slots 1 to 14. Slot 7 is Star-Loom Weaver. Slot 8 is Escarpment Sky-Ray, the canyon manta-leviathan. The names and slots are canon. Costs and stills are not written.",
        ],
      },
    ],
    palette: zephariteLock.palette,
    artSlots: [
      {
        label: "Ochre Star-Sanctuary",
        note: `Locked primary homeland plate. Source: ${zephariteLock.plates[0].source}. Not yet copied into public/.`,
      },
      {
        label: "Star-Song Billabong",
        note: `Secondary homeland plate. Source: ${zephariteLock.plates[1].source}. Not yet copied into public/.`,
      },
      {
        label: "Monsoon Sky-Escarpment",
        note: `Secondary homeland plate. Source: ${zephariteLock.plates[2].source}. Not yet copied into public/.`,
      },
      {
        label: "Zephyr portrait",
        note: "No portrait study is on disk. Drop one in public/ and set portrait.",
      },
      {
        label: "Zephyr roster art",
        note: "The fourteen unit names are locked. No unit stills are on disk yet.",
      },
    ],
    unitSlugs: zephariteLock.roster.map((unit) => unit.slug),
  },
  {
    slug: "cepharion",
    name: "The Cepharion",
    tagline: "Deep-sea, abyssal, squid-inspired people.",
    heroList: "Cepharion",
    status: "deep",
    roster: "written",
    splash:
      "/wiki/images/leonardo/cepharim/15-abyssal-inkborn-masters-of-the-voided-seas-promp-3.jpg",
    summary: [
      "They once swam too deep, and ancient dark Greek myth corrupted them.",
      "On the hero list this people is the Cepharion race. The unit roster that fills their ladder was filed under the earlier title Cepharim. That title is the filling, not a second people.",
    ],
    sections: [
      {
        title: "Name",
        body: [
          "Say Cepharion for the people and for the hero race. Say Cepharim only when pointing at the unit-roster filling. The fourteen units below — Abyssknight Whelp through Poseidon's Betrayer — are that filling.",
        ],
      },
      {
        title: "Aether",
        body: [
          "They fight over the same leaks as the other five peoples. The corruption is the story of how they became what they are. It is not a separate resource.",
        ],
      },
      {
        title: "Roster",
        body: [
          "The ladder is filled, from the barnacle-bronze whelp to Poseidon's Betrayer. The Skykraken painting on disk reads larger than the hatchling slot it sits beside. The hatchling still needs its own image.",
          "Leonardo collection sprites on this page are concept studies of that filling. Pearlspinner is not in the collection.",
        ],
      },
    ],
    gallery: [
      {
        src: "/Cepharim/SkyKraken.jpg",
        alt: "Sky kraken concept over a lightning storm and a drowned coast",
        caption: "Skykraken concept. The roster slot is the hatchling.",
      },
    ],
    artSlots: [
      {
        label: "Cepharion portrait",
        note: "No portrait study is on disk. The sky kraken is a unit concept, not a race portrait.",
      },
    ],
    unitSlugs: [
      "abyssknight-whelp",
      "pearlspinner",
      "jetfin-scout",
      "nerite-boltspitter",
      "charybdis-spawn",
      "brine-sibyl",
      "bathysphere-ram",
      "skykraken-hatchling",
      "cyclotent",
      "drowned-choir",
      "shadowcurrent",
      "atlas-abyssborn",
      "aetherosquid",
      "poseidons-betrayer",
    ],
  },
  {
    slug: "luminarchs",
    name: "The Luminarchs",
    tagline: "Dark, elegant light stealers. Elven in look.",
    heroList: "Luminarch",
    status: "deep",
    roster: "written",
    splash:
      "/wiki/images/leonardo/luminarchs/13-epic-rts-race-splash-background-ornate-rococofut-2.jpg",
    summary: [
      "They drain light and weaponize it.",
      "They want out. They believe they are inside a simulation, and they are. Aether is the substance of that simulation, so it is also the way through the wall. They gather it to escape reality.",
    ],
    sections: [
      {
        title: "Race and class",
        body: [
          "The hero race is Luminarch. The hero class also named Luminarch is a different entry: necrotic, light-vampire flavour, and undead summoning. Do not fold the class into this people.",
        ],
      },
      {
        title: "Aether",
        body: [
          "Light is what they steal on the battlefield. Aether is what they stockpile to leave. An entity cut off from aether becomes mundane, less conscious, and slower. For this people, that cutoff is the wall they are trying to pass.",
        ],
      },
      {
        title: "Roster",
        body: [
          "Fourteen units fill the shared ladder, from the Gloomblade Initiate to the Umbral Hierophant. Builders plant obsidian mirrors that drink the light until a structure forms. Leonardo collection sprites on this page are concept studies of that filling. Reliquary Bearer and Night Eclipse Dragon are not in the collection.",
        ],
      },
    ],
    artSlots: [
      {
        label: "Luminarch portrait",
        note: "No portrait study is on disk. Drop one in public/ and set portrait.",
      },
    ],
    unitSlugs: [
      "gloomblade-initiate",
      "mirrorwright",
      "starved-harrier",
      "shardcaster",
      "chiaroscuro-behemoth",
      "reliquary-bearer",
      "obsidian-colossus",
      "cindermoth",
      "glass-seer",
      "eidolon-binder",
      "shade-stalker",
      "ereshkigals-warden",
      "night-eclipse-dragon",
      "umbral-hierophant",
    ],
  },
];

export function getRace(slug: string): Race | undefined {
  return races.find((r) => r.slug === slug);
}

export function getAllRaceSlugs(): RaceSlug[] {
  return races.map((r) => r.slug);
}
