export type CampaignMap = {
  src: string;
  title: string;
  caption: string;
  href?: string;
};

export type MapCrop = {
  src: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type CropGroup = {
  heading: string;
  crops: MapCrop[];
};

const part = (
  file: string,
  title: string,
  caption: string,
  width: number,
  height: number,
): MapCrop => ({
  src: `/wiki/maps/blackened-cracks/${file}.jpg`,
  title,
  caption,
  width,
  height,
});

export const campaignMaps: CampaignMap[] = [
  {
    src: "/wiki/maps/covenant.jpg",
    title: "Covenant",
    caption:
      "Holy land of spires, the processional bridge, and the demon quarter past the falls.",
    href: "/wiki/maps/covenant",
  },
  {
    src: "/wiki/maps/astral.jpg",
    title: "Astrals",
    caption:
      "Separate flying city-plates in open night, each with its own hull and a waterfall off the rim.",
  },
  {
    src: "/wiki/maps/ascendant.jpg",
    title: "Ascendants",
    caption:
      "Two crescents across the moon-strait. Monastery country above, the dark-moon quarter below.",
  },
];

export const covenantSections = [
  {
    id: "blackened-cracks",
    title: "Blackened Cracks",
    blurb:
      "The south-east shelf. Scorched stone above a cloud chasm, a lava fall off the near cliff, and a bridge west to the Gate of Light.",
  },
];

export const blackenedCracksStudy = {
  src: "/wiki/maps/blackened-cracks/rim-road.jpg",
  title: "The rim road",
  caption:
    "The road along the broken rim, from the Gate of Light in the west to the demon camp on the shelf.",
  width: 2048,
  height: 1136,
};

export const blackenedCracksGroups: CropGroup[] = [
  {
    heading: "The fall",
    crops: [
      part(
        "lava-fall",
        "Lava fall",
        "One ribbon off the near cliff, into the chasm.",
        428,
        636,
      ),
    ],
  },
  {
    heading: "The bridge",
    crops: [
      part(
        "bridge",
        "The span",
        "The intact deck between the gate terrace and the shelf.",
        490,
        240,
      ),
      part(
        "bridge-pier",
        "The pier",
        "The arched support under the span, gold on pale stone.",
        164,
        400,
      ),
    ],
  },
  {
    heading: "The wing",
    crops: [
      part(
        "wing",
        "Angelic wing",
        "A carved wing on the ruined colonnade above the camp.",
        380,
        320,
      ),
    ],
  },
  {
    heading: "The gate",
    crops: [
      part(
        "gate",
        "Golden gate",
        "The Gate of Light. Gold columns, and the angelic lands through them.",
        500,
        370,
      ),
    ],
  },
  {
    heading: "Broken segments",
    crops: [
      part(
        "fragments",
        "Floating segments",
        "Slabs of the old road hanging in the clouds under the span.",
        400,
        480,
      ),
    ],
  },
  {
    heading: "Pillars",
    crops: [
      part("pillar-gold", "Gold", "Fluted gold columns of the gate.", 260, 340),
      part(
        "pillar-standing",
        "Standing",
        "A pale column still upright on the scorched shelf.",
        188,
        360,
      ),
      part(
        "pillar-ruins",
        "Ruined row",
        "Broken white columns behind the camp.",
        380,
        300,
      ),
      part(
        "pillar-stump",
        "Snapped",
        "A column broken at the lip, beside the fall.",
        220,
        290,
      ),
    ],
  },
  {
    heading: "The cliff",
    crops: [
      part(
        "cliff",
        "Cliff side",
        "The black face under the shelf, split by thin lines of fire.",
        512,
        356,
      ),
    ],
  },
  {
    heading: "Textures",
    crops: [
      part("tex-paving", "Pale paving", "The empty court on the shelf.", 300, 190),
      part("tex-scorch", "Scorched road", "Cracked stone along the rim road.", 380, 190),
      part("tex-rock", "Ember rock", "Black cliff stone with fire in the breaks.", 370, 270),
      part("tex-gold", "Gold", "The gate's gold surface.", 220, 220),
      part("tex-marble", "Marble terrace", "Pale stone and gold trim at the gate.", 280, 180),
      part("tex-cloud", "Clouds", "The angelic cloud filling the chasm.", 420, 316),
    ],
  },
];
