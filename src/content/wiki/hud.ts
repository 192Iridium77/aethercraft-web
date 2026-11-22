export type HudExperimentStatus = "wire" | "mock" | "concept" | "shipped";

export type HudRegion = {
  id: string;
  sc2: string;
  aethercraft: string;
  note: string;
};

/** StarCraft 2 → AetherCraft region map. */
export const hudRegions: HudRegion[] = [
  {
    id: "resources",
    sc2: "Top-right minerals / gas / supply",
    aethercraft: "Top-right aether plate (count + owner)",
    note: "One resource. Numerals read as aether glow.",
  },
  {
    id: "portrait",
    sc2: "Bottom-left unit portrait + status",
    aethercraft: "Selection dock portrait / train card",
    note: "SC2 separates portrait from the command card. We fold both into one center dock today.",
  },
  {
    id: "info",
    sc2: "Selected unit strip / building progress",
    aethercraft: "Name, subtitle, health; Barracks shows five queue slots",
    note: "Train queue already reads like SC2 building production.",
  },
  {
    id: "command",
    sc2: "Bottom command card (abilities / train / build)",
    aethercraft: "Missing as its own panel — build/train live in the dock",
    note: "Biggest SC2 gap. Dedicated command card is the main layout fork.",
  },
  {
    id: "minimap",
    sc2: "Bottom-right minimap",
    aethercraft: "Bottom-right minimap; structure slot above it is hidden",
    note: "Keep the corner. Frame in chrome + sapphire recess.",
  },
];

export type HudPalette = {
  id: string;
  title: string;
  theory: string;
  why: string;
  plate: string;
  plateSolid: string;
  edge: string;
  edgeSoft: string;
  chrome: string;
  aether: string;
  aetherBright: string;
  sapphire: string;
  accent2: string;
  copy: string;
  muted: string;
  health: string;
  danger: string;
  voidBg: string;
};

/**
 * Locked: Split crystal.
 * Cyan owns aether. Violet marks special (selection / Reckoning / rare commands).
 * Silver chrome is structure. Health and danger stay outside the brand hues.
 */
export const hudPalette: HudPalette = {
  id: "split-crystal",
  title: "Split crystal",
  theory:
    "Split-complementary energy: cyan primary, violet secondary (logo core), neutral silver structure.",
  why: "Locked for Mission HUD chrome. Cyan = stockpile / energy. Violet = special only. Never paint every bezel violet.",
  plate: "rgba(12, 14, 24, 0.92)",
  plateSolid: "#0c0e18",
  edge: "rgba(210, 214, 224, 0.78)",
  edgeSoft: "rgba(210, 214, 224, 0.28)",
  chrome: "#d0d4de",
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  sapphire: "#2a3a5c",
  accent2: "#7a6ab0",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.70)",
  health: "#4aa88a",
  danger: "#d06070",
  voidBg: "#12141c",
};

export const hudPaletteSwatches: { name: string; color: string; role: string }[] =
  [
    { name: "void", color: hudPalette.voidBg, role: "Playfield" },
    { name: "plate", color: hudPalette.plateSolid, role: "Panel body" },
    { name: "sapphire", color: hudPalette.sapphire, role: "Recessed metal" },
    { name: "chrome", color: hudPalette.chrome, role: "Bezel edge" },
    { name: "aether", color: hudPalette.aether, role: "Energy / stockpile" },
    { name: "numeral", color: hudPalette.aetherBright, role: "Counts / glow" },
    { name: "violet", color: hudPalette.accent2, role: "Special only" },
    { name: "copy", color: hudPalette.copy, role: "Titles / body" },
    { name: "health", color: hudPalette.health, role: "HP fill" },
    { name: "danger", color: hudPalette.danger, role: "Damage / alert" },
  ];

export type HudExperiment = {
  id: string;
  title: string;
  status: HudExperimentStatus;
  thesis: string;
  keep: string[];
  change: string[];
  risk: string;
  prompt?: string;
  mediaSrc?: string;
  mediaAlt?: string;
};

/** Layout prototypes on the locked Split crystal palette. */
export const hudExperiments: HudExperiment[] = [
  {
    id: "current-regions",
    title: "Current regions",
    status: "mock",
    thesis:
      "Mission1 three-region silhouette in Split crystal — palette pass before layout surgery.",
    keep: ["Top-right aether", "Center dock", "Corner minimap"],
    change: ["Chrome + cyan + violet special niche"],
    risk: "Still no dedicated command card.",
  },
  {
    id: "sc2-split",
    title: "SC2 split bar",
    status: "mock",
    thesis:
      "Portrait | info | command card | minimap. Violet on special command tiles only.",
    keep: ["One resource", "Minimap corner"],
    change: ["Dedicated command grid"],
    risk: "Bar width — keep height ~128–148px.",
  },
];

export type HudConcept = {
  id: string;
  title: string;
  src: string;
  body: string;
};

export const hudConcepts: HudConcept[] = [
  {
    id: "leo-04-unique-hud",
    title: "Sigil nucleus · v1",
    src: "/wiki/hud/leo-04-unique-hud.png",
    body: "Diamond crest portrait, circular aether gauge, floating command seals, circular lens minimap — breaks the Protoss bar silhouette.",
  },
  {
    id: "leo-05-unique-hud",
    title: "Sigil nucleus · v2",
    src: "/wiki/hud/leo-05-unique-hud.png",
    body: "Same thesis — diamond command tiles, density ribbon, violet on special only.",
  },
  {
    id: "leo-06-unique-hud",
    title: "Instrument panel",
    src: "/wiki/hud/leo-06-unique-hud.png",
    body: "Consciousness-instrument direction — thin horizon strip, vertical crystal stockpile, arc of seals, lens minimap.",
  },
];

/** Earlier Protoss-leaning passes — kept for contrast, not the target look. */
export const hudConceptsParked: HudConcept[] = [
  {
    id: "leo-01-full-hud",
    title: "Parked · SC2 bar v1",
    src: "/wiki/hud/leo-01-full-hud.png",
    body: "Too close to Protoss command-bar grammar.",
  },
  {
    id: "leo-02-full-hud",
    title: "Parked · SC2 bar v2",
    src: "/wiki/hud/leo-02-full-hud.png",
    body: "Too close to Protoss command-bar grammar.",
  },
  {
    id: "leo-03-full-hud",
    title: "Parked · SC2 bar v3",
    src: "/wiki/hud/leo-03-full-hud.png",
    body: "Too close to Protoss command-bar grammar.",
  },
];

export const hudBrief = {
  title: "HUD & chrome",
  eyebrow: "INTERFACE",
  intro:
    "Split crystal is locked. Take readability from RTS tradition, not a Protoss clone. Target: AetherCraft’s own diamond-sigil / aether-instrument language with real borders and icons.",
  reference:
    "Cyan owns aether. Violet is special only. Silver is structure. Prefer floating plates, crest portrait, circular gauges — not a continuous SC2 bottom bar.",
  materials:
    "Desaturated chrome structure, cyan energy, violet secondary, health/danger outside brand hues.",
  logoSrc: "/AetherCraft/BigLogo.png",
};
