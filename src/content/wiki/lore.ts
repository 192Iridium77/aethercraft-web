export type LoreSection = {
  title: string;
  kicker?: string;
  body: string[];
  table?: { headers: string[]; rows: string[][] };
  links?: { href: string; label: string; note: string }[];
};

export const lorePage = {
  title: "Aether & the match",
  lede: "Canon as of 2026-10-17. What aether is, how a map carries it, why the six peoples fight over it, and how a match is played.",
  sections: [
    {
      title: "What aether is",
      body: [
        "Aether is what consciousness uses to collapse the wave function and shape reality. Novel and magical feats are acts of that collapse. Spells and machines both run on it, the way machines run on oil.",
        "It is always in the air. A map does not have a single level of it. Density changes from region to region.",
        "It is also what powers time in the aether realm. That realm is a simulated reality. An entity cut off from aether becomes mundane, less conscious, and slower, as if it no longer has the energy to render its next frame.",
        "Aether is the one match resource, and it is already the purchase price of a unit. A Militia is 50. A Mauler is 250. A Reckoning sweep spends none.",
      ],
    },
    {
      title: "On the map",
      body: [
        "Ambient density is a strategic layer, not flavour. Magical creatures are drawn to dense aether. They are born from it. A base in a high region is the place for spellcasting battles and for high technology. A base in a low region is the place to avoid that war.",
      ],
      table: {
        headers: ["Region", "Feel", "Combat", "Risk"],
        rows: [
          [
            "Lower aether",
            "Safer, duller",
            "Lower mana regeneration. Fights stay physical.",
            "Safer ground, little magical payoff",
          ],
          [
            "Higher aether",
            "Magical, unstable",
            "Higher mana regeneration. Spellcasting and high machinery both thrive.",
            "High risk, high reward",
          ],
        ],
      },
    },
    {
      title: "Harvest",
      body: [
        "Aether leaks out of the ground. A machine draws that leak into a stockpile. The stockpile is the oil: it buys units, fuels spells, and powers machines.",
        "The harvester should look like the zero-point and free-energy machines from conspiracy imagery: coils, toroids, staged rings, a device that claims to pull power out of empty space. That look is the art direction. In this world the claim is true, and the fuel is aether.",
      ],
    },
    {
      title: "Why they fight",
      body: [
        "The six base races fight over the leaks, and each spends aether for a different end. Other race ideas exist in the design notes and are not canon. They are not listed here.",
      ],
      links: [
        {
          href: "/wiki/races/luminarchs",
          label: "The Luminarchs",
          note: "They gather aether to escape the simulation. Aether is the substance of that simulation, and the way through the wall.",
        },
        {
          href: "/wiki/races/covenant",
          label: "The Covenant",
          note: "A divine contract. Virtue hardens them toward angels, sin toward demons. Angels call aether down by prayer. Demons spend it on torture, chaos, and deception.",
        },
        {
          href: "/wiki/races/ascendants",
          label: "The Ascendants",
          note: "They use aether to elevate consciousness, in the manner of Zen practice, and to make psychic attacks.",
        },
        {
          href: "/wiki/races/astrals",
          label: "The Astrals",
          note: "They call aether by song and use it to control machines. An ancient AI, thought long extinct, is the source of their power.",
        },
        {
          href: "/wiki/races/cepharion",
          label: "The Cepharion",
          note: "Deep-sea and squid-inspired. They swam too deep and were corrupted by ancient dark Greek myth.",
        },
        {
          href: "/wiki/races/zephyr",
          label: "The Zephyr",
          note: "Weather-themed, bird-like sky people. Zepharite on the hero list. Homeland aesthetic and the fourteen-unit roster locked 27 December 2026. Ochre Star-Sanctuary is the primary palette.",
        },
      ],
    },
    {
      title: "How a match plays",
      body: [
        "AetherCraft is a hero-based RTS/MOBA hybrid. The focus is strategic spell combat, base defense, and destroying the enemy. There is no last-hit. Micromanagement stays light.",
        "The goal is to defend your base and destroy the enemy's. Accessible at the start, high skill cap at mastery. Endless hero variation comes from spell and gear combinations. The readability aimed at is League of Legends. The strategic depth aimed at is Dungeons & Dragons and StarCraft.",
      ],
    },
    {
      title: "Heroes in the match",
      body: [
        "Each hero is unique. No two are the same. A hero buys gear. Gear is customisation and counterplay.",
        "Abilities come in two layers. Racial abilities are shared by the species or faction. Class abilities are chosen from a larger spell pool. Ascendants, as the example, have 4 innate Lunar spells, plus access to about 8 Pyromancy spells to choose from.",
        "A hero equips 4 active spells at a time, on QWER. A class can hold up to 12 spells: 3 small, 3 medium, 3 large, and 3 ultra. Small spells are low cost, utility or poke. Medium spells are the core. Large spells are impactful, with long cooldowns. Ultra spells are ultimate-tier, or a transformation. Simple at first. Deep once the pool is known.",
        "A hero respawns on a cooldown, in the sanctuary. During the wait, that player can keep building their base. Race, class, and the five stats live on the Heroes page.",
      ],
      table: {
        headers: ["Band", "Count", "Role"],
        rows: [
          ["Small", "3", "Low cost. Utility or poke"],
          ["Medium", "3", "Core abilities"],
          ["Large", "3", "Impactful, long cooldowns"],
          ["Ultra", "3", "Ultimate-tier, or a transformation"],
        ],
      },
      links: [
        {
          href: "/wiki/heroes",
          label: "Heroes",
          note: "The six hero races, the five stats, and the class list. Character Creation Option A is locked: a centered 3D hero dais with split slate-glass panels. A later ideation pass is labeled there and is not in code.",
        },
      ],
    },
    {
      title: "Aether, the match resource",
      body: [
        "One resource: aether.",
        "At the start, aether increases over time. Resource gathering and workers come later.",
        "No last hits. Aether is earned by participation: defending structures, healing, or dealing damage. The point is teamwork and what you contributed, not click precision.",
      ],
    },
    {
      title: "Counterplay",
      body: [
        "A player can inspect enemy spell loadouts. The information is partial. That inspection is information warfare.",
        "Loadouts may be locked during the fight. They can be changed on respawn or in downtime. Dying to fire and coming back with fire resistance is the shape of a counterbuild.",
        "Information, adaptation, and timing count as much as mechanical skill.",
      ],
    },
    {
      title: "Sanctuary",
      body: [
        "You respawn in a sanctuary. Markets there sell items. Spells are attuned there.",
        "Nothing is built inside the sanctuary.",
        "A sanctuary belongs to a single race. More than one player can share that one base.",
      ],
    },
    {
      title: "Map",
      kicker: "Proposed, not locked",
      body: [
        "Maps are square. Each corner is a team's sanctuary. That layout supports 2v2v2v2, 3v3v3v3, or 6v6.",
        "The opening of a match may be a loadout and build phase: a set number of minutes to place the base, the defenses, and the traps. The length of that phase is not set.",
        "Hand-drawn campaign maps, which are a different layer from this match proposal, are on the Maps page. The shared building ladder those bases are built from is on Buildings.",
      ],
      links: [
        {
          href: "/wiki/maps",
          label: "Campaign maps",
          note: "Covenant lands, the Astral plates, and the Ascendant moon-strait. Zepharite homeland biomes — Ochre Star-Sanctuary, Star-Song Billabong, and Monsoon Sky-Escarpment — are on the Maps page. The Campaigns List screen is locked as four campaign cards plus a right-hand detail panel.",
        },
        {
          href: "/wiki/buildings#ladder",
          label: "Building ladder",
          note: "Eleven shared slots. Only the Covenant filling is named and drawn.",
        },
      ],
    },
  ] satisfies LoreSection[],
};
