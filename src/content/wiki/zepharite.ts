export type ZepharitePaletteToken = {
  name: string;
  hex: string;
};

export type ZephariteHomelandPlate = {
  name: string;
  role: string;
  source: string;
  body: string;
};

export type ZephariteRosterUnit = {
  ladder: number;
  slug: string;
  name: string;
  slot: string;
  tagline?: string;
  howItWorks?: string[];
};

export const zephariteLock = {
  lockedOn: "27 December 2026",
  lockedBy: "Matt Martin",
  primaryName: "Ochre Star-Sanctuary",
  primarySource: "art/concepts/zepharite-homeland/01-ochre-star-sanctuary.jpg",
  summary: [
    "Matt Martin locked the Zepharite homeland and unit aesthetic on 27 December 2026. The primary homeland and unit palette is Ochre Star-Sanctuary: sunlit red-ochre sandstone mesas, weathered wind-carved monoliths, luminous turquoise and cyan Aether crystal veins, and warm gold-sky accents.",
    "Star-Song Billabong and Monsoon Sky-Escarpment are secondary homeland concepts. They mark distinct regions or time-of-day states on the Zepharite homeland map. Ochre Star-Sanctuary remains the primary aesthetic and the unit colour palette.",
    "Unit and architectural direction fuses Australian Aboriginal and Dreaming-inspired mythologies with AetherCraft's ethereal celestial science-fiction fantasy. Weathered red-ochre stone, leather, and mineral tones carry glowing cyan Aether veins and wind-carved celestial motifs. Designs and glyphs stay original and respectful. Generic Western medieval armour is out.",
    "Matt Martin locked all fourteen Zepharite shared-ladder units on 27 December 2026, alongside the Ochre Star-Sanctuary homeland aesthetic. Slot 7 is Star-Loom Weaver. Slot 8 keeps the name Escarpment Sky-Ray, with an updated canyon manta-leviathan description. Hero models remain in concept design. Costs and stills are not written.",
  ],
  roster: [
    { ladder: 1, slug: "dust-devil-harebound", name: "Dust-Devil Harebound", slot: "Small soldier" },
    { ladder: 2, slug: "vein-setter", name: "Vein-Setter", slot: "Small builder" },
    { ladder: 3, slug: "billabong-star-moth", name: "Billabong Star-Moth", slot: "Small flying unit" },
    { ladder: 4, slug: "returning-arc-hunter", name: "Returning Arc-Hunter", slot: "Basic ranged unit" },
    { ladder: 5, slug: "sandstone-goanna", name: "Sandstone Goanna", slot: "Mid-sized ground monster" },
    { ladder: 6, slug: "spring-keeper", name: "Spring-Keeper", slot: "Healer / support, pre-epic" },
    {
      ladder: 7,
      slug: "star-loom-weaver",
      name: "Star-Loom Weaver",
      slot: "Siege ground unit",
      tagline:
        "Monumental ochre-sandstone siege orb-weaver. Raises carved sandstone spires and draws glowing turquoise aether-silk tension beams to pull down fortifications.",
      howItWorks: [
        "Matt Martin locked this name on 27 December 2026 as Zepharite ladder slot 7: Siege ground unit.",
        "A monumental ochre-sandstone siege orb-weaver, loosely inspired by Australian Aboriginal web-weaver spider traditions. The name and visuals are original. No sacred motifs are copied.",
        "Carved sandstone spires rise on its back. It draws glowing turquoise aether-silk tension beams between those spires and uses the tension to pull down fortifications.",
        "The unit uses the locked Ochre Star-Sanctuary palette and the Zepharite unit direction: weathered red-ochre stone, leather, and mineral tones, with glowing cyan Aether veins and wind-carved celestial motifs.",
        "No cost, stats, or still are written.",
      ],
    },
    {
      ladder: 8,
      slug: "escarpment-sky-ray",
      name: "Escarpment Sky-Ray",
      slot: "Mid-sized flying monster",
      tagline:
        "Sleek canyon manta-leviathan. Backlit cyan star-veined translucent wings, obsidian-and-ochre dorsal spines, and crackling cyan wingtip arcs.",
      howItWorks: [
        "Matt Martin locked this name on 27 December 2026 as Zepharite ladder slot 8: Mid-sized flying monster. The name stays Escarpment Sky-Ray. The locked visual is the sleeker canyon manta-leviathan.",
        "Backlit cyan star-veined translucent wings, obsidian-and-ochre dorsal spines, and crackling cyan wingtip arcs.",
        "The unit uses the locked Ochre Star-Sanctuary palette and the Zepharite unit direction: weathered red-ochre stone, leather, and mineral tones, with glowing cyan Aether veins and wind-carved celestial motifs.",
        "No cost, stats, or still are written.",
      ],
    },
    { ladder: 9, slug: "sky-emu-star-seer", name: "Sky-Emu Star Seer", slot: "Spellcaster" },
    { ladder: 10, slug: "monolith-ancestor-caller", name: "Monolith Ancestor-Caller", slot: "Summoner" },
    { ladder: 11, slug: "heat-mirage-walker", name: "Heat-Mirage Walker", slot: "Stealth / infiltration" },
    { ladder: 12, slug: "great-aether-serpent", name: "Great Aether Serpent", slot: "Unique large monster" },
    { ladder: 13, slug: "monsoon-cloud-leviathan", name: "Monsoon Cloud-Leviathan", slot: "Huge flying monster" },
    { ladder: 14, slug: "serpent-avatar", name: "Serpent Avatar", slot: "Epic unit" },
  ] satisfies ZephariteRosterUnit[],
  palette: [
    { name: "Sunlit red-ochre sandstone", hex: "#be8458" },
    { name: "Deep terracotta", hex: "#874024" },
    { name: "Shadow earth", hex: "#4e2210" },
    { name: "Luminous cyan Aether", hex: "#6ec0cf" },
    { name: "Cyan vein core", hex: "#59b9ce" },
    { name: "Warm gold-sky", hex: "#f4d29c" },
    { name: "Pale cloud / limestone", hex: "#fbf8da" },
  ] satisfies ZepharitePaletteToken[],
  plates: [
    {
      name: "Ochre Star-Sanctuary",
      role: "Primary homeland and unit palette",
      source: "art/concepts/zepharite-homeland/01-ochre-star-sanctuary.jpg",
      body: "Sunlit red-ochre sandstone mesas, weathered wind-carved monoliths, luminous turquoise and cyan Aether crystal veins, and warm gold-sky accents. This plate is the locked primary aesthetic and the unit colour palette.",
    },
    {
      name: "Star-Song Billabong",
      role: "Secondary region or time-of-day state",
      source: "art/concepts/zepharite-homeland/02-star-song-billabong.jpg",
      body: "Night and celestial songlines, white-barked river gums, and carved basalt star-stones. A secondary homeland concept for a distinct region or time-of-day state on the Zepharite map.",
    },
    {
      name: "Monsoon Sky-Escarpment",
      role: "Secondary region or time-of-day state",
      source: "art/concepts/zepharite-homeland/03-monsoon-sky-escarpment.jpg",
      body: "Dark emerald cliff faces, hanging flora, and glowing cyan updrafts. A secondary homeland concept for a distinct region or time-of-day state on the Zepharite map.",
    },
  ] satisfies ZephariteHomelandPlate[],
};
