export type Unit = {
  slug: string;
  name: string;
  race: string;
  slot: string;
  alignment?: string;
  status: "live" | "stub";
  aetherCost?: number;
  tagline: string;
  howItWorks: string[];
  stats?: { label: string; value: string }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  animationNotes?: string[];
};

export const units: Unit[] = [
  {
    slug: "militia",
    name: "Militia",
    race: "covenant",
    slot: "Small soldier (Barracks)",
    alignment: "Legion",
    status: "live",
    aetherCost: 50,
    tagline: "Basic Covenant infantry — the current Barracks train target.",
    howItWorks: [
      "Fills the small-soldier slot. Trained from the Legion Drill Hall once Barracks training ships.",
      "Cheap frontline chaff. A Mauler Reckoning sweep that catches three Militia removes 150 aether for zero aether spent on the ability.",
      "Player-controllable Legion unit with spear kit on Mission1.",
    ],
    stats: [
      { label: "Aether", value: "50" },
      { label: "Role", value: "Light melee infantry" },
      { label: "Train", value: "Barracks / Legion Drill Hall" },
    ],
    gallery: [
      {
        src: "/wiki/units/militia.png",
        alt: "Militia",
        caption: "Idle",
      },
    ],
  },
  {
    slug: "artisan",
    name: "Artisan",
    race: "covenant",
    slot: "Small builder (Homebase)",
    alignment: "Legion",
    status: "live",
    tagline: "Legion worker — harvests aether and places structures.",
    howItWorks: [
      "Fills the small-builder slot from the Homebase / Command Hall line.",
      "Stormforged hammer on the right hand. Harvests aether nodes and builds the Legion base.",
      "Idle, walk, and harvest clips are the current animation reference for worker feel.",
    ],
    stats: [
      { label: "Role", value: "Worker / builder" },
      { label: "Team", value: "Legion (player)" },
      { label: "Weapon", value: "Stormforged hammer" },
    ],
    gallery: [
      {
        src: "/wiki/units/artisan-idle.png",
        alt: "Artisan idle",
        caption: "Idle",
      },
      {
        src: "/wiki/units/artisan-walk.png",
        alt: "Artisan walk",
        caption: "Walk",
      },
      {
        src: "/wiki/units/artisan-harvest.png",
        alt: "Artisan harvest",
        caption: "Harvest",
      },
    ],
    animationNotes: [
      "Idle, walk, and harvest loops are the first visual demos for worker motion.",
      "Future wiki demos can host short clips beside these stills.",
    ],
  },
  {
    slug: "mauler",
    name: "Mauler",
    race: "covenant",
    slot: "Mid-sized ground monster",
    alignment: "Demons",
    status: "live",
    aetherCost: 250,
    tagline:
      "Slow demonic heavy — Reckoning turns absorbed damage into a sweeping arc.",
    gallery: [
      {
        src: "/wiki/units/mauler-alert.png",
        alt: "Mauler",
        caption: "Alert pose",
      },
    ],
    howItWorks: [
      "Tier 5 heavy ground infantry. High HP and armour, high melee damage, short range, slow move.",
      "Reckoning fills as the Mauler takes damage. At threshold it is Primed; the next melee becomes a directional ~120° sweep, then Reckoning resets. No manual cast — enemies help decide when AoE is ready.",
      "Sweep: full damage to primary, reduced to secondaries in the arc. On the current profile (28 base), primary is ×4 and secondaries ×3.6 — enough to clear clustered Militia.",
      "Weak to kite and spread ranged. Strong into melee blobs that stand in front of it.",
    ],
    stats: [
      { label: "Aether", value: "250" },
      { label: "Base melee", value: "28" },
      { label: "Sweep primary", value: "×4 (112)" },
      { label: "Sweep secondary", value: "×3.6 (~100.8)" },
      { label: "Sweep arc", value: "~120°" },
      { label: "Identity", value: "Basic attack + Reckoning passive" },
    ],
  },
  {
    slug: "harpy",
    name: "Harpy",
    race: "covenant",
    slot: "Flying scout / attacker",
    alignment: "Demons",
    status: "live",
    tagline: "Crimson horned flyer — spear, wings, and thorn-hook tail.",
    gallery: [
      {
        src: "/wiki/units/harpy.png",
        alt: "Harpy",
        caption: "Combat stance",
      },
    ],
    howItWorks: [
      "Demonic Covenant flyer using Crimson Horned Valkyr clips with Crimson Thorn Spear, Infernal Wings, and Thornfang Hook tail.",
      "Patrol-chase AI acquires hostiles and leashes home; player orders ignore the leash.",
      "Animation and flight VFX demos belong on the demos boards once clips are cut.",
    ],
    stats: [
      { label: "Role", value: "Flying unit" },
      { label: "Kit", value: "Spear + wings + tail" },
      { label: "AI", value: "Patrol chase + leash" },
    ],
  },
  {
    slug: "dawnbow",
    name: "Dawnbow",
    race: "covenant",
    slot: "Angel archer",
    alignment: "Angels",
    status: "stub",
    tagline: "Covenant angel archer.",
    howItWorks: [
      "The bow and the wings are separate pieces mounted on the body.",
    ],
    gallery: [
      {
        src: "/wiki/units/dawnbow.png",
        alt: "Dawnbow",
        caption: "Aim",
      },
    ],
  },
  {
    slug: "aureate",
    name: "Aureate Warden",
    race: "covenant",
    slot: "Angel warden",
    alignment: "Angels",
    status: "stub",
    tagline: "Covenant angel warden.",
    howItWorks: [
      "The shield and the wings are separate pieces mounted on the body.",
    ],
    gallery: [
      {
        src: "/wiki/units/aureate.png",
        alt: "Aureate Warden",
        caption: "Idle",
      },
    ],
  },
  {
    slug: "silverwing",
    name: "Silverwing",
    race: "covenant",
    slot: "Legion flyer",
    alignment: "Legion",
    status: "stub",
    tagline: "Legion flyer.",
    howItWorks: ["Part of the Covenant model set."],
    gallery: [
      {
        src: "/wiki/units/silverwing.png",
        alt: "Silverwing",
        caption: "Silverwing",
      },
    ],
  },
];

const roster: { slug: string; name: string; alignment: "Angels" | "Demons"; slot: string }[] = [
  { slug: "arclight", name: "Arclight", alignment: "Angels", slot: "Angel" },
  { slug: "fang", name: "Fang", alignment: "Angels", slot: "Angel" },
  { slug: "harrier", name: "Harrier", alignment: "Angels", slot: "Angel" },
  { slug: "lifebringer", name: "Lifebringer", alignment: "Angels", slot: "Angel" },
  { slug: "oracle", name: "Oracle", alignment: "Angels", slot: "Angel" },
  { slug: "siege", name: "Siege", alignment: "Angels", slot: "Angel" },
  { slug: "sentinel", name: "Sentinel", alignment: "Angels", slot: "Angel" },
  { slug: "seraph", name: "Seraph", alignment: "Angels", slot: "Angel" },
  { slug: "sovereign", name: "Sovereign", alignment: "Angels", slot: "Angel" },
  { slug: "throne", name: "Throne", alignment: "Angels", slot: "Angel" },
  { slug: "veilwalker", name: "Veilwalker", alignment: "Angels", slot: "Angel" },
  { slug: "blightbearer", name: "Blightbearer", alignment: "Demons", slot: "Demon" },
  { slug: "dawnblight", name: "Dawnblight", alignment: "Demons", slot: "Demon" },
  { slug: "harbinger", name: "Harbinger", alignment: "Demons", slot: "Demon" },
  { slug: "hellforge-engine", name: "Hellforge Engine", alignment: "Demons", slot: "Demon" },
  { slug: "overlord", name: "Overlord", alignment: "Demons", slot: "Demon" },
  { slug: "skyterror", name: "Skyterror", alignment: "Demons", slot: "Demon" },
  { slug: "soul-crucible", name: "Soul Crucible", alignment: "Demons", slot: "Demon" },
  { slug: "soulflayer", name: "Soulflayer", alignment: "Demons", slot: "Demon" },
];

for (const entry of roster) {
  units.push({
    slug: entry.slug,
    name: entry.name,
    race: "covenant",
    slot: entry.slot,
    alignment: entry.alignment,
    status: "stub",
    tagline: entry.alignment === "Angels" ? "Covenant angel." : "Covenant demon.",
    howItWorks: ["Part of the Covenant model set."],
    gallery: [
      {
        src: `/wiki/units/${entry.slug}.png`,
        alt: entry.name,
        caption: entry.name,
      },
    ],
  });
}

export function getUnit(slug: string): Unit | undefined {
  return units.find((u) => u.slug === slug);
}

export function getAllUnitSlugs(): string[] {
  return units.map((u) => u.slug);
}

export function getUnitsForRace(raceSlug: string): Unit[] {
  return units.filter((u) => u.race === raceSlug);
}
