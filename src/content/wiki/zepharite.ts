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

export const zephariteLock = {
  lockedOn: "27 December 2026",
  lockedBy: "Matt Martin",
  primaryName: "Ochre Star-Sanctuary",
  primarySource: "art/concepts/zepharite-homeland/01-ochre-star-sanctuary.jpg",
  summary: [
    "Matt Martin locked the Zepharite homeland and unit aesthetic on 27 December 2026. The primary homeland and unit palette is Ochre Star-Sanctuary: sunlit red-ochre sandstone mesas, weathered wind-carved monoliths, luminous turquoise and cyan Aether crystal veins, and warm gold-sky accents.",
    "Star-Song Billabong and Monsoon Sky-Escarpment are secondary homeland concepts. They mark distinct regions or time-of-day states on the Zepharite homeland map. Ochre Star-Sanctuary remains the primary aesthetic and the unit colour palette.",
    "Unit and architectural direction fuses Australian Aboriginal and Dreaming-inspired mythologies with AetherCraft's ethereal celestial science-fiction fantasy. Weathered red-ochre stone, leather, and mineral tones carry glowing cyan Aether veins and wind-carved celestial motifs. Designs and glyphs stay original and respectful. Generic Western medieval armour is out.",
    "Hero models and the fourteen-unit roster are currently in concept design. No unit names are written.",
  ],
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
