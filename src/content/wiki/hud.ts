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

/** Locked title shell — Matt chose Leonardo sigil-rail C1 + website BigLogo / button.webp. */
export const titleShellLocked: HudConcept = {
  id: "title-shell-locked",
  title: "Locked · sigil rail + real chrome",
  src: "/wiki/hud/title-shell-locked-composited.jpg",
  body: "Sigil-rail over the website HeroBackground.jpg — chrome edge, center aether filament under BigLogo.png and button.webp (Campaign / Quit). Leonardo title plates stay parked for contrast.",
};

/**
 * Title screen forks — Flare 16:9 ×2 each. C1 locked; others parked for contrast.
 * Prompts: aethercraft-web/art/hud-prompts/leo-title-*.txt
 */
export const titleInterfaceConcepts: HudConcept[] = [
  titleShellLocked,
  {
    id: "title-shell-source",
    title: "Source · sigil rail C1",
    src: "/wiki/hud/title-shell-locked.jpg",
    body: "Raw Leonardo plate Matt downloaded. Fake PLAY / SETTINGS are art only.",
  },
  {
    id: "leo-title-c-sigil-rail-0",
    title: "Parked · sigil rail C0",
    src: "/wiki/hud/leo-title-c-sigil-rail-0.jpg",
    body: "Not chosen. Same layout fork, other roll.",
  },
  {
    id: "leo-title-a-crest-float-0",
    title: "Parked · crest float A0",
    src: "/wiki/hud/leo-title-a-crest-float-0.jpg",
    body: "Not chosen.",
  },
  {
    id: "leo-title-a-crest-float-1",
    title: "Parked · crest float A1",
    src: "/wiki/hud/leo-title-a-crest-float-1.jpg",
    body: "Not chosen.",
  },
  {
    id: "leo-title-b-horizon-dock-0",
    title: "Parked · horizon dock B0",
    src: "/wiki/hud/leo-title-b-horizon-dock-0.jpg",
    body: "Not chosen.",
  },
  {
    id: "leo-title-b-horizon-dock-1",
    title: "Parked · horizon dock B1",
    src: "/wiki/hud/leo-title-b-horizon-dock-1.jpg",
    body: "Not chosen.",
  },
];

/** Locked build HUD — Matt chose Leonardo option C (command tray). */
export const buildInterfaceLocked: HudConcept = {
  id: "build-tray-locked",
  title: "Locked · command tray",
  src: "/wiki/hud/build-tray-locked.png",
  body: "MAT-171. Chrome frame, category rail, diamond building tiles. Barracks and home base stay the only live kinds; Leonardo roster names are art only.",
};

/** Locked placement preview — cyan wireframe hologram crop from the same plate. */
export const buildHologramLocked: HudConcept = {
  id: "build-hologram-locked",
  title: "Locked · placement hologram",
  src: "/wiki/hud/build-hologram-locked.png",
  body: "MAT-172. Cyan wireframe building ghost on a faint ground grid while placement is armed. Separate from the tray HUD.",
};

export type CursorAttemptStatus = "candidate" | "locked" | "archived";

export const cursorGlyphs = [
  { id: "pointer", label: "Pointer", file: "pointer.png" },
  { id: "pan-up", label: "Pan Up", file: "pan-up.png" },
  { id: "pan-down", label: "Pan Down", file: "pan-down.png" },
  { id: "pan-left", label: "Pan Left", file: "pan-left.png" },
  { id: "pan-right", label: "Pan Right", file: "pan-right.png" },
] as const;

export type CursorGlyph = (typeof cursorGlyphs)[number];

export type CursorAttempt = {
  id: string;
  ticket: "MAT-173";
  label: string;
  title: string;
  status: CursorAttemptStatus;
  rationale: string;
  /** Public directory for the 256×256 transparent PNGs. No trailing slash. */
  directory: string;
  sheet: string;
};

/**
 * MAT-173 cursor sets. Attempt A is locked; B and C stay archived.
 * Hotspot for the pointer is the tip (top-left of the glyph).
 */
export const cursorAttempts: readonly CursorAttempt[] = [
  {
    id: "attempt-a",
    ticket: "MAT-173",
    label: "Attempt A",
    title: "Silver & Cyan Aether Shard",
    status: "locked",
    rationale:
      "Polished silver-chrome filigree bezel cradling a glowing cyan aether crystal blade, matching the locked MAT-171 command-tray chrome (#d0d4de structure, #1eb6d4 / #d4f4fa energy).",
    directory: "/wiki/cursors/attempt-a",
    sheet: "/wiki/cursors/attempt-a/sheet.png",
  },
  {
    id: "attempt-b",
    ticket: "MAT-173",
    label: "Attempt B",
    title: "Split-Crystal Relic",
    status: "archived",
    rationale:
      "Not chosen. Brushed dark steel and antique-gold housing with a dual-polarity core (pale cyan-white ice on one facet, warm crimson-amber on the other), echoing the Covenant split-crystal HUD.",
    directory: "/wiki/cursors/attempt-b",
    sheet: "/wiki/cursors/attempt-b/sheet.png",
  },
  {
    id: "attempt-c",
    ticket: "MAT-173",
    label: "Attempt C",
    title: "Minimalist Arcane Glass",
    status: "archived",
    rationale:
      "Not chosen. Faceted cyan-ice glass with a sharp dark-navy rim and minimal ornament, built for instant readability over busy grass or lava at 32px / 48px.",
    directory: "/wiki/cursors/attempt-c",
    sheet: "/wiki/cursors/attempt-c/sheet.png",
  },
];

/**
 * Locked cursor set — same role as the MAT-171 tray and MAT-172 hologram locks.
 * Matt locked Attempt A on 2026-12-01.
 */
export const cursorSetLocked = {
  id: "cursors-locked",
  ticket: "MAT-173" as const,
  attemptId: "attempt-a",
  title: "Locked · Attempt A — Silver & Cyan Aether Shard",
  status: "locked" as const,
  body: "MAT-173. Locked 2026-12-01. Matt: best readability and alignment with the locked chrome/cyan HUD.",
};

export function cursorGlyphSrc(
  attempt: CursorAttempt,
  file: CursorGlyph["file"],
) {
  return `${attempt.directory}/${file}`;
}

/** Build-mode forks — C locked; A/B kept for contrast. */
export const buildInterfaceConcepts: HudConcept[] = [
  buildInterfaceLocked,
  buildHologramLocked,
  {
    id: "leo-build-c-command-tray",
    title: "Source · command tray plate",
    src: "/wiki/hud/leo-build-c-command-tray.jpg",
    body: "Full Leonardo plate that produced the locked tray and hologram crops.",
  },
  {
    id: "leo-build-a-seal-grid",
    title: "Parked · seal grid",
    src: "/wiki/hud/leo-build-a-seal-grid.jpg",
    body: "Not chosen. Double-diamond seals for building choices.",
  },
  {
    id: "leo-build-b-card-dock",
    title: "Parked · card dock",
    src: "/wiki/hud/leo-build-b-card-dock.jpg",
    body: "Not chosen. Square crystal build cards in the selection dock.",
  },
];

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

/** Locked Character Creation — Option A, centered 3D hero dais. */
export const characterCreationLocked: HudConcept = {
  id: "charcreate-option-a",
  title: "Locked · Character Creation Option A",
  src: "/wiki/interface/charcreate-option-a.jpg",
  body: "Hero Customization. A 3D hero stands on a centered dais. Split slate-glass panels sit left and right: identity on the left (name, race, gender, class, level) and the five stats on the right, with Total Stat Points. Cyan pill buttons Save Hero and Back sit under the dais. Silver chrome hairlines, cyan and violet crystal diamonds, void plate. No gold.",
};

/** Locked Campaigns List — four cards plus a right-hand detail panel. */
export const campaignsListLocked: HudConcept = {
  id: "campaigns-list-four-card",
  title: "Locked · Campaigns List",
  src: "/wiki/interface/campaigns-list.jpg",
  body: "Four campaign cards in a row, selected card lit in cyan. A right-hand detail panel shows the chosen campaign’s hero, race, class, and level. Create Hero and Back are cyan pill buttons. Same slate glass, silver chrome, and crystal-diamond language as Character Creation.",
};

export const menuInterfaceConcepts: HudConcept[] = [
  characterCreationLocked,
  campaignsListLocked,
];
