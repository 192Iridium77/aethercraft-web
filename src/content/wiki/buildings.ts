export type Building = {
  slug: string;
  name: string;
  slot: string;
  order: number;
  neutralNote: string;
  angelicNote: string;
  demonicNote: string;
  legionImage: string;
  demonicImage: string;
};

export const buildings: Building[] = [
  {
    slug: "oath-forge-bastion",
    name: "Oath-Forge Bastion",
    slot: "Homebase / Command Hall",
    order: 1,
    neutralNote: "Central dome with radiating wings of silver plating.",
    angelicNote: "Dome capped with a halo disc. Glowing inscriptions orbit.",
    demonicNote: "Dome fractures into black iron ribs. Cracks glow like a forge.",
    legionImage: "/wiki/images/covenant/legion/buildings/oath-forge-bastion.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/oath-forge-bastion.jpg",
  },
  {
    slug: "legion-drill-hall",
    name: "Legion Drill Hall",
    slot: "Barracks",
    order: 2,
    neutralNote: "Square courtyard. A statue of a soldier at the entry.",
    angelicNote: "The statue morphs into a saintly figure with wings.",
    demonicNote: "The statue twists into a horned warlord. Courtyard cracked with lava veins.",
    legionImage: "/wiki/images/covenant/legion/buildings/legion-drill-hall.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/legion-drill-hall.jpg",
  },
  {
    slug: "sky-spire",
    name: "Sky Spire",
    slot: "Aerie / Launchpad",
    order: 3,
    neutralNote: "Tall watchtower with a landing platform.",
    angelicNote: "The tower elongates, ringed by hovering light orbs.",
    demonicNote: "The tower slouches. Spikes protrude. Crows or bats circle.",
    legionImage: "/wiki/images/covenant/legion/buildings/sky-spire.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/sky-spire.jpg",
  },
  {
    slug: "missile-cloister",
    name: "Missile Cloister",
    slot: "Range Hall",
    order: 4,
    neutralNote: "Courtyard with training dummies and ranged emplacements.",
    angelicNote: "Training dummies replaced by golden statues. Projectiles gleam.",
    demonicNote: "Dummies impaled. Torches burn at the corners. Jagged roofing.",
    legionImage: "/wiki/images/covenant/legion/buildings/missile-cloister.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/missile-cloister.jpg",
  },
  {
    slug: "crystal-collegium",
    name: "Crystal Collegium",
    slot: "Arcane Academy",
    order: 5,
    neutralNote: "Square base. Crystal obelisks at each corner.",
    angelicNote: "Obelisks hover slightly and refract light outward.",
    demonicNote: "Obelisks bleed molten light. Shards fracture into spikes.",
    legionImage: "/wiki/images/covenant/legion/buildings/crystal-collegium.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/crystal-collegium.jpg",
  },
  {
    slug: "veilhouse",
    name: "Veilhouse",
    slot: "Sanctum of Shadows",
    order: 6,
    neutralNote: "Stepped building with narrow slits. Watchful, discreet.",
    angelicNote: "Surfaces shimmer like polished mirror. Light refracts around corners.",
    demonicNote: "Walls lean jaggedly. Doorways widen into gaping maws.",
    legionImage: "/wiki/images/covenant/legion/buildings/veilhouse.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/veilhouse.jpg",
  },
  {
    slug: "menagerie-bastion",
    name: "Menagerie Bastion",
    slot: "Beast Forge / Monstrosity Lair",
    order: 7,
    neutralNote: "Semi-circular stable with armored gates.",
    angelicNote: "Gates shimmer with light. Wing-motifs at the arches.",
    demonicNote: "Gates jagged, dripping chains. Sulfur vents at the base.",
    legionImage: "/wiki/images/covenant/legion/buildings/menagerie-bastion.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/menagerie-bastion.jpg",
  },
  {
    slug: "market-of-oaths",
    name: "Market of Oaths",
    slot: "Merchant's Hall / Trade Nexus",
    order: 8,
    neutralNote: "Open square with a silver vault and trade stalls.",
    angelicNote: "Stalls levitate. The vault is topped with a radiant disc.",
    demonicNote: "Vault cracked open. Chains coil around it. Infernal smoke.",
    legionImage: "/wiki/images/covenant/legion/buildings/market-of-oaths.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/market-of-oaths.jpg",
  },
  {
    slug: "forge-of-accord",
    name: "Forge of Accord",
    slot: "Workshop / Foundry",
    order: 9,
    neutralNote: "Blocky silver factory with gears exposed.",
    angelicNote: "Gears polished gold. The glowing furnace looks like a holy kiln.",
    demonicNote: "Furnace belches black smoke. Gears jagged. Molten leaks.",
    legionImage: "/wiki/images/covenant/legion/buildings/forge-of-accord.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/forge-of-accord.jpg",
  },
  {
    slug: "pantheon-hall",
    name: "Pantheon Hall",
    slot: "Hall of Heroes",
    order: 10,
    neutralNote: "Monument-lined corridor with effigies.",
    angelicNote: "Effigies haloed. Radiant floor inlays.",
    demonicNote: "Effigies toppled. Blood-red statues rise.",
    legionImage: "/wiki/images/covenant/legion/buildings/pantheon-hall.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/pantheon-hall.jpg",
  },
  {
    slug: "bulwark-tower",
    name: "Bulwark Tower",
    slot: "Defensive structure",
    order: 11,
    neutralNote: "Silver spire turret with a cross-slit.",
    angelicNote: "Fires radiant beams. Spire capped with a halo ring.",
    demonicNote: "Fires molten bolts. Spire capped with horns.",
    legionImage: "/wiki/images/covenant/legion/buildings/bulwark-tower.jpg",
    demonicImage: "/wiki/images/covenant/demons/buildings/bulwark-tower.jpg",
  },
];

export const buildingVariantsNote =
  "One neutral mesh is the common denominator. Angelic and demonic forms are material swaps plus bolt-on details. Neutral: silver, regimented, Roman legion × brutalist. Angelic: glowing refracted light, halos, soaring lines. Demonic: cracked metal, bone and chain, fire and magma seams.";

export const coreProgression: {
  order: number;
  slot: string;
  trains: string;
  upgrades: string;
}[] = [
  {
    order: 1,
    slot: "Homebase / Command Hall",
    trains: "Builders. The home base trains Artisans in the current slice.",
    upgrades:
      "Economy, race-specific passives, and tier unlocks. Five upgrades. Higher tiers unlock higher-tier buildings and units, and can mount defensive armaments.",
  },
  {
    order: 2,
    slot: "Barracks",
    trains: "Basic infantry, the small soldier. The Barracks trains Militia in the current slice.",
    upgrades: "Infantry armour, weapons, and formations.",
  },
  {
    order: 3,
    slot: "Aerie / Launchpad",
    trains: "A basic flying scout, and later an epic flying unit.",
    upgrades: "Air speed, vision, and attack.",
  },
  {
    order: 4,
    slot: "Range Hall",
    trains: "The basic ranged unit.",
    upgrades: "Projectiles and missiles, and range extension.",
  },
  {
    order: 5,
    slot: "Arcane Academy",
    trains: "Spellcasters, healers, and support.",
    upgrades: "Mana regeneration, spell damage, and healing efficiency.",
  },
  {
    order: 6,
    slot: "Sanctum of Shadows",
    trains: "Assassins, spies, and summoners.",
    upgrades: "Stealth detection, infiltration, summoning, and religious buffs.",
  },
  {
    order: 7,
    slot: "Beast Forge / Monstrosity Lair",
    trains: "A mid-sized ground monster and a unique large ground monster.",
    upgrades: "An epic ground unit, and a titan at max tier.",
  },
  {
    order: 8,
    slot: "Merchant's Hall / Trade Nexus",
    trains: "No unit. Passive gold and resource trickle.",
    upgrades: "Trading routes, economic boosts, and market manipulation.",
  },
  {
    order: 9,
    slot: "Workshop / Foundry",
    trains:
      "Siege units. Also boosts the production speed of every unit-producing building.",
    upgrades: "Siege upgrades.",
  },
  {
    order: 10,
    slot: "Hall of Heroes",
    trains: "No unit line.",
    upgrades: "Hero items, resurrection, and ammunition.",
  },
  {
    order: 11,
    slot: "Defensive structures",
    trains: "A category, not one building: race-themed turrets, walls, and traps.",
    upgrades:
      "The Silent Spire is the first turret of this kind armed in Mission1. Bulwark Tower is the Covenant name for the defensive structure.",
  },
];

export const buildingsIntro = [
  "Canon as of 2026-10-17. Eleven slots, shared by every race. Only the Covenant filling is named. Astral, Ascendant, Zephyr, Cepharion, and Luminarch buildings have no names yet, so this page does not invent them.",
  "Zepharite architecture follows the homeland lock of 27 December 2026: weathered red-ochre stone, leather, and mineral tones, with glowing cyan Aether veins and wind-carved celestial motifs. Building names for that filling are still unwritten.",
  "Off the battlefield, Covenant architecture is the gothic cathedral in the lore: baroque and high gothic, domes, flying buttresses, ornate stone. Walls were started and not finished. The meshes below are the battlefield set, not those cathedrals.",
];
