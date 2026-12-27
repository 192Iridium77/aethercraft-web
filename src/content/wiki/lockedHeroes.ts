import type { RaceSlug } from "./races";

export type LockedHeroPlate = {
  src: string;
  alt: string;
  caption: string;
};

export type LockedHeroGroup = {
  title: string;
  note: string;
  plates: LockedHeroPlate[];
};

const pipelineNote =
  "Locked by Matt on 27 December 2026 for the 3D pipeline. Hero bodies are weaponless because weapons depend on the chosen class. Weapons, wings, halos and similar accessories are separate 3D models. About 6,000 polygons per hero body.";

export const lockedHeroesByRace: Partial<Record<RaceSlug, LockedHeroGroup[]>> = {
  covenant: [
    {
      title: "Hero Units: Seraphim",
      note: `${pipelineNote} Male is locked v4. Female is locked v3.`,
      plates: [
        {
          src: "/wiki/images/heroes/hero-seraphim-male.webp",
          alt: "Locked Seraphim male hero, white and gold vestments, wings, and a halo",
          caption: "Male — locked v4",
        },
        {
          src: "/wiki/images/heroes/hero-seraphim-female.webp",
          alt: "Locked Seraphim female hero, white and gold gown, wings, and a halo",
          caption: "Female — locked v3",
        },
      ],
    },
    {
      title: "Hero Units: Fallen One",
      note: `${pipelineNote} Male and Female are locked v3.`,
      plates: [
        {
          src: "/wiki/images/heroes/hero-fallenone-male.webp",
          alt: "Locked Fallen One male hero in black and gold demonic plate, with horns and a tail",
          caption: "Male — locked v3",
        },
        {
          src: "/wiki/images/heroes/hero-fallenone-female.webp",
          alt: "Locked Fallen One female hero in black and crimson demonic plate, with horns and a tail",
          caption: "Female — locked v3",
        },
      ],
    },
  ],
  ascendants: [
    {
      title: "Hero Units",
      note: `${pipelineNote} Male and Female are locked v2. The concept plates show a staff. Under the weaponless rule, the staff is a separate class weapon model.`,
      plates: [
        {
          src: "/wiki/images/heroes/hero-ascendant-male.webp",
          alt: "Locked Ascendant male hero in teal and gold armour, holding a crescent staff",
          caption: "Male — locked v2",
        },
        {
          src: "/wiki/images/heroes/hero-ascendant-female.webp",
          alt: "Locked Ascendant female hero in teal and gold dress, holding a crescent staff",
          caption: "Female — locked v2",
        },
      ],
    },
  ],
  astrals: [
    {
      title: "Hero Units",
      note: `${pipelineNote} Male and Female are locked v2. The concept plates show twin energy blades. Under the weaponless rule, those blades are separate class weapon models.`,
      plates: [
        {
          src: "/wiki/images/heroes/hero-astral-male.webp",
          alt: "Locked Astral male hero in gold filigree armour, with wings and twin energy blades",
          caption: "Male — locked v2",
        },
        {
          src: "/wiki/images/heroes/hero-astral-female.webp",
          alt: "Locked Astral female hero in gold filigree armour, with wings and twin energy blades",
          caption: "Female — locked v2",
        },
      ],
    },
  ],
  cepharion: [
    {
      title: "Hero Units",
      note: `${pipelineNote} Male and Female are locked v5, Direction B: bioluminescent tentacle-crowned abyssals in the original Cepharim palette.`,
      plates: [
        {
          src: "/wiki/images/heroes/hero-cepharion-male.webp",
          alt: "Locked Cepharion male hero, Direction B, teal skin, tentacle crown, and teal-gold plate",
          caption: "Male — locked v5 Direction B",
        },
        {
          src: "/wiki/images/heroes/hero-cepharion-female.webp",
          alt: "Locked Cepharion female hero, Direction B, teal skin, tentacle crown, and teal-gold plate",
          caption: "Female — locked v5 Direction B",
        },
      ],
    },
  ],
  luminarchs: [
    {
      title: "Hero Units",
      note: `${pipelineNote} Male and Female are locked v3.`,
      plates: [
        {
          src: "/wiki/images/heroes/hero-luminarch-male.webp",
          alt: "Locked Luminarch male hero in black plate with gold light veins and a gold crown",
          caption: "Male — locked v3",
        },
        {
          src: "/wiki/images/heroes/hero-luminarch-female.webp",
          alt: "Locked Luminarch female hero in black plate with gold light veins and a gold crown",
          caption: "Female — locked v3",
        },
      ],
    },
  ],
};

export function lockedHeroesForRace(slug: RaceSlug): LockedHeroGroup[] {
  return lockedHeroesByRace[slug] ?? [];
}
