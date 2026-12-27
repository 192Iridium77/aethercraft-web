import type { RaceSlug } from "./races";

export type LeonardoGalleryItem = {
  src: string;
  alt: string;
  caption?: string;
};

export type LeonardoGallerySection = {
  id: string;
  title: string;
  note: string;
  items: LeonardoGalleryItem[];
  columns?: 2 | 3 | 4;
  frame?: "16/10" | "16/9" | "1/1" | "21/9";
  fit?: "cover" | "contain";
};

/** Studio / brand art from the AetherCraft Leonardo collection. */
export const studioLeonardoSections: LeonardoGallerySection[] = [
  {
    id: "studio-title",
    title: "Title-screen concepts",
    note: "Leonardo collection studies for the AetherCraft title screen and establishing plates. Concept art, not the locked sigil-rail title.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/AetherCraft/HeroBackground.jpg",
        alt: "AetherCraft cinematic concept",
        caption: "AetherCraft cinematic concept. Cinematic concept art for AetherCraft. Already on disk as the marketing hero plate.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/02-ultra-detailed-cinematic-digital-art-a-vast-overgrown-amphitheatre-of.jpg",
        alt: "Overgrown amphitheatre of ancient titans",
        caption: "Overgrown amphitheatre of ancient titans. Cinematic study — a vast overgrown amphitheatre of ancient titans.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/03-aethercraft-ultra-detailed-cinematic-concept-art-for-an-rts-title-scre.jpg",
        alt: "RTS title-screen concept",
        caption: "RTS title-screen concept. Title-screen concept — a vast overgrown amphitheatre of ancient titans.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/04-aethercraft-ultra-detailed-cinematic-concept-art-for-an-rts-title-scre.jpg",
        alt: "RTS title-screen concept, second take",
        caption: "RTS title-screen concept, second take. Title-screen concept — amphitheatre of ancient titans, second take.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/15-ultradetailed-cinematic-digital-art-a-vast-over-4.jpg",
        alt: "Overgrown amphitheatre, high-resolution study",
        caption: "Overgrown amphitheatre, high-resolution study. Cinematic study — a vast overgrown amphitheatre of ancient titans.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/16-aethercraft-ultradetailed-cinematic-concept-art-f-5.jpg",
        alt: "RTS title-screen concept, Lucid Origin",
        caption: "RTS title-screen concept, Lucid Origin. Title-screen concept — amphitheatre of ancient titans.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/17-aethercraft-ultradetailed-cinematic-concept-art-f-6.jpg",
        alt: "RTS title-screen concept, Lucid Origin second take",
        caption: "RTS title-screen concept, Lucid Origin second take. Title-screen concept — amphitheatre of ancient titans, second take.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/18-aethercraft-ultradetailed-cinematic-concept-art-f-2.jpg",
        alt: "RTS title-screen concept, Lucid Origin third take",
        caption: "RTS title-screen concept, Lucid Origin third take. Title-screen concept — amphitheatre of ancient titans, third take.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/19-aethercraft-cinematic-painterly-concept-art-for-a-4.jpg",
        alt: "Floating amphitheatre, painterly title-screen study",
        caption: "Floating amphitheatre, painterly title-screen study. Painterly title-screen concept — a vast floating amphitheatre of ancient titans.",
      },
    ],
  },
  {
    id: "studio-logos",
    title: "Logos and wordmarks",
    note: "Wordmark, title-logo, and menu-bar studies from the AetherCraft collection.",
    columns: 2,
    frame: "16/10",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/aethercraft/01-aethercraft-wordmark-logo-single-word-aethercraft-ornate-rococo-futuri.jpg",
        alt: "AetherCraft wordmark logo",
        caption: "AetherCraft wordmark logo. Wordmark study — single word “AetherCraft”, ornate rococo futurism.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/07-aethercraft-title-logo-large-transparent-3d-object-epic-sci-fi-fantasy.jpg",
        alt: "Title logo, 3D object study",
        caption: "Title logo, 3D object study. Title logo study — large 3D object.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/08-design-a-menu-bar-logo-for-aether-realms-the-word-aether-should-be-in.jpg",
        alt: "Aether Realms menu-bar logo",
        caption: "Aether Realms menu-bar logo. Menu-bar logo study for Aether Realms. Earlier title treatment, not the locked AetherCraft wordmark.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/12-aethercraft-wordmark-logo-single-word-aethercraft-7.png",
        alt: "AetherCraft wordmark, later study",
        caption: "AetherCraft wordmark, later study. Wordmark study — single word AetherCraft.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/14-aethercraft-title-logo-large-transparent-3d-objec-2.png",
        alt: "Title logo, later 3D study",
        caption: "Title logo, later 3D study. Title logo study — large 3D object.",
      },
    ],
  },
  {
    id: "studio-ui",
    title: "Buttons, divider, and cursors",
    note: "UI element studies. The locked match cursor remains MAT-173 Attempt A.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/aethercraft/05-aethercraft-mouse-cursor-high-detail-top-down-game-cursor-ornate-rococ.jpg",
        alt: "Mouse cursor study",
        caption: "Mouse cursor study. High-detail top-down game cursor. Concept, not the locked MAT-173 cursor.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/06-aethercraft-wide-ui-button-no-text-high-detail-rectangular-game-ui-ele.jpg",
        alt: "Wide UI button, no text",
        caption: "Wide UI button, no text. High-detail rectangular game UI button study, no text.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/09-aethercraft-thin-and-wide-divider-no-texthighdetai-3.png",
        alt: "Thin and wide UI divider",
        caption: "Thin and wide UI divider. Horizontal game UI divider study, no text.",
      },
      {
        src: "/AetherCraft/ButtonSprite.png",
        alt: "Wide UI button sprite",
        caption: "Wide UI button sprite already on disk. High-detail rectangular game UI element, no text.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/11-aethercraft-ui-button-no-text-highdetail-game-ui-3.png",
        alt: "UI button, no text",
        caption: "UI button, no text. High-detail game UI button study, no text.",
      },
      {
        src: "/wiki/images/leonardo/aethercraft/13-aethercraft-mouse-cursor-highdetail-topdown-game-6.png",
        alt: "Mouse cursor, later study",
        caption: "Mouse cursor, later study. High-detail top-down game cursor. Concept, not the locked MAT-173 cursor.",
      },
    ],
  }
];

/** Collection art organised for each race page. */
export const raceLeonardoSections: Record<RaceSlug, LeonardoGallerySection[]> = {
  "covenant": [
  {
    id: "cov-splash",
    title: "Covenant — splash art",
    note: "Collection splash studies. The panoramic splash already on this page stays.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/02-ultra-high-quality-cinematic-race-splash-artwork-3.jpg",
        alt: "Covenant cinematic race splash",
        caption: "Covenant cinematic race splash. Cinematic race splash artwork of The Covenant. Collection study.",
      },
      {
        src: "/Covenant/Lucid_Realism_Ultra_high_quality_panoramic_race_splash_artwork_1_19eb26ac-fe58-454a-86eb-7afd90bdfb7c.jpg",
        alt: "Covenant panoramic race splash",
        caption: "Covenant panoramic race splash. Panoramic race splash already used on this page.",
      },
      {
        src: "/Covenant/Campaign.jpg",
        alt: "Covenant campaign splash",
        caption: "Covenant campaign splash. Cinematic race splash already used on the marketing site as the campaign plate.",
      },
    ],
  },
  {
    id: "cov-biome",
    title: "Covenant — biome and maps",
    note: "The Sanctified Expanse biome studies from the Covenant collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/00-covenant-biome-the-sanctified-expanse-futuristi-2.jpg",
        alt: "The Sanctified Expanse",
        caption: "The Sanctified Expanse. Covenant biome study — futuristic divine-war landscape.",
      },
      {
        src: "/wiki/images/leonardo/covenant/01-covenant-biome-the-sanctified-expanse-futuristi-5.jpg",
        alt: "The Sanctified Expanse, second take",
        caption: "The Sanctified Expanse, second take. Covenant biome study, second take.",
      },
    ],
  },
  {
    id: "cov-buildings",
    title: "Covenant — buildings",
    note: "Shared-ladder building concepts from the Covenant collection. These are studies of the eleven slots, not the named Legion and Demonic filling already on the Buildings page.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/buildings/00-11-defensive-structures-tower-obelisk-towerisom-1.jpg",
        alt: "11 — Defensive structures, tower / obelisk",
        caption: "11 — Defensive structures, tower / obelisk. Isometric RTS building concept for the shared defensive-structure slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/01-10-hall-of-heroesisometric-rts-building-silver-p-1.jpg",
        alt: "10 — Hall of Heroes",
        caption: "10 — Hall of Heroes. Isometric RTS building concept for the shared Hall of Heroes slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/02-9-workshop-foundryisometric-rts-building-silver-0.jpg",
        alt: "9 — Workshop / Foundry",
        caption: "9 — Workshop / Foundry. Isometric RTS building concept for the shared Workshop / Foundry slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/03-8-merchants-hall-trade-nexusisometric-rts-build-2.jpg",
        alt: "8 — Merchant's Hall / Trade Nexus",
        caption: "8 — Merchant's Hall / Trade Nexus. Isometric RTS building concept for the shared Merchant's Hall slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/04-7-beast-forge-monstrosity-lairisometric-rts-bui-1.jpg",
        alt: "7 — Beast Forge / Monstrosity Lair",
        caption: "7 — Beast Forge / Monstrosity Lair. Isometric RTS building concept for the shared Beast Forge slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/05-6-sanctum-of-shadowsisometric-rts-building-angul-2.jpg",
        alt: "6 — Sanctum of Shadows",
        caption: "6 — Sanctum of Shadows. Isometric RTS building concept for the shared Sanctum of Shadows slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/06-5-arcane-academyisometric-rts-building-silver-ci-3.jpg",
        alt: "5 — Arcane Academy",
        caption: "5 — Arcane Academy. Isometric RTS building concept for the shared Arcane Academy slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/07-4-range-hallisometric-rts-building-silver-archer-2.jpg",
        alt: "4 — Range Hall",
        caption: "4 — Range Hall. Isometric RTS building concept for the shared Range Hall slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/08-3-aerie-launchpadisometric-rts-building-silver-0.jpg",
        alt: "3 — Aerie / Launchpad",
        caption: "3 — Aerie / Launchpad. Isometric RTS building concept for the shared Aerie / Launchpad slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/09-2-barracksisometric-rts-building-silver-training-2.jpg",
        alt: "2 — Barracks",
        caption: "2 — Barracks. Isometric RTS building concept for the shared Barracks slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/buildings/10-1-homebase-command-hallisometric-rts-building-s-2.jpg",
        alt: "1 — Homebase / Command Hall",
        caption: "1 — Homebase / Command Hall. Isometric RTS building concept for the shared Homebase / Command Hall slot.",
      },
    ],
  },
  {
    id: "cov-textures",
    title: "Covenant — textures",
    note: "Seamless tileable RTS texture studies.",
    columns: 4,
    frame: "1/1",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/textures/00-seamless-tileable-rts-texture-angelic-city-pavers-gothic-style-no-obje.jpg",
        alt: "Covenant texture: angelic city pavers",
        caption: "Covenant texture: angelic city pavers. Seamless tileable RTS texture — angelic city pavers, gothic style. Study 1.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/01-seamless-tileable-rts-texture-angelic-city-pavers-gothic-style-no-obje.jpg",
        alt: "Covenant texture: angelic city pavers, study 2",
        caption: "Covenant texture: angelic city pavers, study 2. Seamless tileable RTS texture — angelic city pavers, gothic style. Study 2.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/02-seamless-tileable-rts-texture-angelic-city-pavers-gothic-style-no-obje.jpg",
        alt: "Covenant texture: angelic city pavers, study 3",
        caption: "Covenant texture: angelic city pavers, study 3. Seamless tileable RTS texture — angelic city pavers, gothic style. Study 3.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/03-seamless-tileable-rts-texture-ground-and-deep-blue-water-no-objects-no.jpg",
        alt: "Covenant texture: ground and deep blue water",
        caption: "Covenant texture: ground and deep blue water. Seamless tileable RTS texture — ground and deep blue water.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/04-seamless-tileable-rts-texture-city-pavers-no-objects-no-props-flat-lig.jpg",
        alt: "Covenant texture: city pavers",
        caption: "Covenant texture: city pavers. Seamless tileable RTS texture — city pavers. Study 1.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/05-seamless-tileable-rts-texture-city-pavers-no-objects-no-props-flat-lig.jpg",
        alt: "Covenant texture: city pavers, study 2",
        caption: "Covenant texture: city pavers, study 2. Seamless tileable RTS texture — city pavers. Study 2.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/06-seamless-tileable-rts-texture-city-pavers-no-objects-no-props-flat-lig.jpg",
        alt: "Covenant texture: city pavers, study 3",
        caption: "Covenant texture: city pavers, study 3. Seamless tileable RTS texture — city pavers. Study 3.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/07-seamless-tileable-rts-texture-demonic-evil-lava-no-objects-no-props-fl.jpg",
        alt: "Covenant texture: demonic lava",
        caption: "Covenant texture: demonic lava. Seamless tileable RTS texture — demonic lava. Study 1.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/08-seamless-tileable-rts-texture-demonic-evil-lava-no-objects-no-props-fl.jpg",
        alt: "Covenant texture: demonic lava, study 2",
        caption: "Covenant texture: demonic lava, study 2. Seamless tileable RTS texture — demonic lava. Study 2.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/09-seamless-tileable-rts-texture-demonic-evil-lava-no-objects-no-props-fl.jpg",
        alt: "Covenant texture: demonic lava, study 3",
        caption: "Covenant texture: demonic lava, study 3. Seamless tileable RTS texture — demonic lava. Study 3.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/10-seamless-tileable-rts-ground-texture-dry-covenant-dirt-areas-no-object.jpg",
        alt: "Covenant texture: dry dirt",
        caption: "Covenant texture: dry dirt. Seamless tileable RTS ground texture — dry Covenant dirt. Study 1.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/11-seamless-tileable-rts-ground-texture-dry-covenant-dirt-areas-no-object.jpg",
        alt: "Covenant texture: dry dirt, study 2",
        caption: "Covenant texture: dry dirt, study 2. Seamless tileable RTS ground texture — dry Covenant dirt. Study 2.",
      },
      {
        src: "/wiki/images/leonardo/covenant/textures/12-seamless-tileable-rts-ground-texture-dry-covenant-dirt-areas-no-object.jpg",
        alt: "Covenant texture: dry dirt, study 3",
        caption: "Covenant texture: dry dirt, study 3. Seamless tileable RTS ground texture — dry Covenant dirt. Study 3.",
      },
    ],
  },
  {
    id: "cov-angels",
    title: "Angels",
    note: "Angel unit sprite concepts from the Angels collection. Names come from the Leonardo file names. They are not locked to the current model set.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/angels/00-14-seraph-supremetopdown-isometric-rts-sprite-or-5.jpg",
        alt: "14 — Seraph Supreme",
        caption: "14 — Seraph Supreme. Isometric RTS sprite concept. Collection name; not locked to the Seraph model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/01-12-ziz-sky-sovereigntopdown-isometric-rts-sprite-1.jpg",
        alt: "12 — Ziz Sky Sovereign",
        caption: "12 — Ziz Sky Sovereign. Isometric RTS sprite concept. Collection name; not locked to the Sovereign model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/02-13-throne-of-radiancetopdown-isometric-rts-sprit-4.jpg",
        alt: "13 — Throne of Radiance",
        caption: "13 — Throne of Radiance. Isometric RTS sprite concept. Collection name; not locked to the Throne model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/03-11-metatrons-sentineltopdown-isometric-rts-sprit-1.jpg",
        alt: "11 — Metatron's Sentinel",
        caption: "11 — Metatron's Sentinel. Isometric RTS sprite concept. Collection name; not locked to the Sentinel model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/04-10-heavenly-siegeenginetopdown-isometric-rts-spr-2.jpg",
        alt: "10 — Heavenly Siege Engine",
        caption: "10 — Heavenly Siege Engine. Isometric RTS sprite concept. Collection name; not locked to the Siege model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/05-9-heavens-lifebringertopdown-isometric-rts-sprit-0.jpg",
        alt: "9 — Heaven's Lifebringer",
        caption: "9 — Heaven's Lifebringer. Isometric RTS sprite concept. Collection name; not locked to the Lifebringer model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/06-8-veilwalkertopdown-isometric-rts-sprite-ornate-5.jpg",
        alt: "8 — VeilWalker",
        caption: "8 — VeilWalker. Isometric RTS sprite concept. Collection name; not locked to the Veilwalker model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/07-7-ophanic-oracletopdown-isometric-rts-sprite-orn-0.jpg",
        alt: "7 — Ophanic Oracle",
        caption: "7 — Ophanic Oracle. Isometric RTS sprite concept. Collection name; not locked to the Oracle model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/08-6-virtue-harriertopdown-isometric-rts-sprite-orn-4.jpg",
        alt: "6 — Virtue Harrier",
        caption: "6 — Virtue Harrier. Isometric RTS sprite concept. Collection name; not locked to the Harrier model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/09-5-lionguard-cherubtopdown-isometric-rts-sprite-o-7.jpg",
        alt: "5 — LionGuard Cherub",
        caption: "5 — LionGuard Cherub. Isometric RTS sprite concept. Collection name; not locked to a written angel slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/10-4-bow-of-the-dawntopdown-isometric-rts-sprite-or-7.jpg",
        alt: "4 — Bow of the Dawn",
        caption: "4 — Bow of the Dawn. Isometric RTS sprite concept. Collection name; Dawnbow is the current slice name for a related ranged unit.",
      },
    ],
  },
  {
    id: "cov-angels-splash",
    title: "Angels — splash art",
    note: "Splash study from the Angels collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/angels/11-ultra-high-quality-cinematic-race-splash-artwork-of-th-2.jpg",
        alt: "Angel race splash study",
        caption: "Angel race splash study. Cinematic splash study from the Angels collection.",
      },
    ],
  },
  {
    id: "cov-angels-biome",
    title: "Angels — biome",
    note: "Isometric RTS tile studies from the Angels biome collection.",
    columns: 3,
    frame: "1/1",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/00-topdown-isometric-rts-tile-rococofuturism-style-2.jpg",
        alt: "Angel biome tile 1",
        caption: "Angel biome tile 1. Top-down isometric RTS tile — rococo futurism study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/01-topdown-isometric-rts-tile-rococofuturism-style-0.jpg",
        alt: "Angel biome tile 2",
        caption: "Angel biome tile 2. Top-down isometric RTS tile — rococo futurism study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/02-topdown-isometric-rts-tile-rococofuturism-style-1.jpg",
        alt: "Angel biome tile 3",
        caption: "Angel biome tile 3. Top-down isometric RTS tile — rococo futurism study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/03-topdown-isometric-rts-tile-rococofuturism-style-2.jpg",
        alt: "Angel biome tile 4",
        caption: "Angel biome tile 4. Top-down isometric RTS tile — rococo futurism study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/04-topdown-isometric-rts-tile-rococofuturism-style-2.jpg",
        alt: "Angel biome tile 5",
        caption: "Angel biome tile 5. Top-down isometric RTS tile — rococo futurism study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/05-top-topdown-isometric-rts-tile-rococofuturism-st-3.jpg",
        alt: "Angel biome tile 6",
        caption: "Angel biome tile 6. Top-down isometric RTS tile — rococo futurism study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/biome/06-topdown-isometric-rts-tile-ornate-rococofuturism-1.jpg",
        alt: "Angel biome tile 7",
        caption: "Angel biome tile 7. Top-down isometric RTS tile — ornate rococo futurism study.",
      },
    ],
  },
  {
    id: "cov-angels-buildings",
    title: "Angels — buildings",
    note: "Residential, gateway, and terrain-building studies from the Angels buildings collection.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/angels/buildings/00-top-down-isometric-rts-residential-building-medium-density-covenant-ur.jpg",
        alt: "Medium-density Covenant apartment",
        caption: "Medium-density Covenant apartment. Top-down isometric residential building study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/buildings/01-top-down-isometric-rts-residential-building-small-covenant-townhouse-i.jpg",
        alt: "Small Covenant townhouse",
        caption: "Small Covenant townhouse. Top-down isometric residential building study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/buildings/02-top-down-isometric-rts-residential-building-small-covenant-townhouse-i.jpg",
        alt: "Small Covenant townhouse, second take",
        caption: "Small Covenant townhouse, second take. Top-down isometric residential building study, second take.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/buildings/03-top-down-isometric-rts-architectural-asset-enormous-monumental-gateway.jpg",
        alt: "Monumental gateway arch",
        caption: "Monumental gateway arch. Top-down isometric architectural asset study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/buildings/04-top-down-isometric-rts-terrain-building-tile-monumental-futuristic-byz.jpg",
        alt: "Monumental Byzantine bridge tile",
        caption: "Monumental Byzantine bridge tile. Top-down isometric terrain building tile study.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/buildings/05-top-down-isometric-rts-terrain-building-tile-modular-segment-of-an-eno.jpg",
        alt: "Modular tall building segment",
        caption: "Modular tall building segment. Top-down isometric terrain building tile — modular segment of an enormous wall.",
      },
    ],
  },
  {
    id: "cov-angels-weapons",
    title: "Angels — weapons",
    note: "White-gold bow studies from the Angels weapons collection.",
    columns: 2,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/angels/weapons/00-side-on-view-of-a-bow-for-archery-whitegold-with-3.jpg",
        alt: "White-gold bow, side view",
        caption: "White-gold bow, side view. Weapon study — side-on view of a white-gold archery bow.",
      },
      {
        src: "/wiki/images/leonardo/covenant/angels/weapons/01-radiant-bow-and-arrow-for-archery-whitegold-with-3.jpg",
        alt: "Radiant white-gold bow and arrow",
        caption: "Radiant white-gold bow and arrow. Weapon study — radiant bow and arrow.",
      },
    ],
  },
  {
    id: "cov-demons",
    title: "Demons",
    note: "Demon unit sprite concepts from the Demons collection. Names come from the Leonardo file names.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/demons/06-5-molochs-maulertopdown-isometric-rts-sprite-orn-3.jpg",
        alt: "5 — Moloch's Mauler",
        caption: "5 — Moloch's Mauler. Isometric RTS sprite concept. Collection name; Mauler is the current slice unit.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/07-8-soulflayer-shadetopdown-isometric-rts-sprite-o-6.jpg",
        alt: "8 — Soulflayer Shade",
        caption: "8 — Soulflayer Shade. Isometric RTS sprite concept. Collection name; not locked to the Soulflayer model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/08-13-soul-crucibletopdown-isometric-rts-sprite-orn-4.jpg",
        alt: "13 — Soul Crucible",
        caption: "13 — Soul Crucible. Isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/09-12-leviathan-sky-terrortopdown-isometric-rts-spr-1.jpg",
        alt: "12 — Leviathan Sky Terror",
        caption: "12 — Leviathan Sky Terror. Isometric RTS sprite concept. Collection name; not locked to the Skyterror model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/10-7-infernal-warlocktopdown-isometric-rts-sprite-o-3.jpg",
        alt: "7 — Infernal Warlock",
        caption: "7 — Infernal Warlock. Isometric RTS sprite concept. Collection name; not locked to a written demon slot.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/11-14-satanic-overlordtopdown-isometric-rts-sprite-2.jpg",
        alt: "14 — Satanic Overlord",
        caption: "14 — Satanic Overlord. Isometric RTS sprite concept. Collection name; not locked to the Overlord model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/12-11-beelzebubs-harbingertopdown-isometric-rts-spr-0.jpg",
        alt: "11 — Beelzebub's Harbinger",
        caption: "11 — Beelzebub's Harbinger. Isometric RTS sprite concept. Collection name; not locked to the Harbinger model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/13-10-hellforged-siegeenginetopdown-isometric-rts-s-2.jpg",
        alt: "10 — Hellforged Siege Engine",
        caption: "10 — Hellforged Siege Engine. Isometric RTS sprite concept. Collection name; not locked to the Hellforge Engine model.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/14-9-blightbearertopdown-isometric-rts-sprite-ornat-7.jpg",
        alt: "9 — Blightbearer",
        caption: "9 — Blightbearer. Isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/15-6-harpy-of-abaddontopdown-isometric-rts-sprite-o-2.jpg",
        alt: "6 — Harpy of Abaddon",
        caption: "6 — Harpy of Abaddon. Isometric RTS sprite concept. Collection name; Harpy is the current slice unit.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/16-5-molochs-maulertopdown-isometric-rts-sprite-orn-0.jpg",
        alt: "5 — Moloch's Mauler, wide take",
        caption: "5 — Moloch's Mauler, wide take. Isometric RTS sprite concept, wide take.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/17-4-bow-of-the-dusktopdown-isometric-rts-sprite-or-7.jpg",
        alt: "4 — Bow of the Dusk",
        caption: "4 — Bow of the Dusk. Isometric RTS sprite concept. Collection name; not locked to a written demon slot.",
      },
    ],
  },
  {
    id: "cov-demons-splash",
    title: "Demons — splash art",
    note: "Splash study from the Demons collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/demons/18-ultra-high-quality-cinematic-race-splash-artwork-of-th-0.jpg",
        alt: "Demon race splash study",
        caption: "Demon race splash study. Cinematic splash study from the Demons collection.",
      },
    ],
  },
  {
    id: "cov-demons-studies",
    title: "Demons — studies",
    note: "Modelling breakdowns: character, weapon, and wing isolations.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/demons/00-lets-further-apart-for-3d-modelling-more-symmetry-needs-to-be-clearer.jpg",
        alt: "Demon modelling study — arms apart",
        caption: "Demon modelling study — arms apart. Modelling study: limbs further apart so symmetry reads for 3D. Concept, not a roster unit.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/01-just-the-character-no-weapons-no-wings-1.jpg",
        alt: "Demon character study — no weapons, no wings",
        caption: "Demon character study — no weapons, no wings. Character study isolated for modelling.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/02-just-the-weapon-singular-nothing-else-0.jpg",
        alt: "Demon weapon study — singular",
        caption: "Demon weapon study — singular. Weapon isolated for modelling.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/03-just-the-wings-0.jpg",
        alt: "Demon wing study",
        caption: "Demon wing study. Wings isolated for modelling.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/04-without-the-weapon-0.jpg",
        alt: "Demon character study — without the weapon",
        caption: "Demon character study — without the weapon. Character study with the weapon removed.",
      },
      {
        src: "/wiki/images/leonardo/covenant/demons/05-just-the-weapon-0.jpg",
        alt: "Demon weapon study",
        caption: "Demon weapon study. Weapon isolated for modelling.",
      },
    ],
  },
  {
    id: "cov-demons-buildings",
    title: "Demons — buildings",
    note: "Demonic terrain-building study.",
    columns: 2,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/demons/buildings/00-top-down-isometric-rts-terrain-building-tile-monumental-demonic-bridge.jpg",
        alt: "Monumental demonic bridge",
        caption: "Monumental demonic bridge. Top-down isometric terrain building tile study.",
      },
    ],
  },
  {
    id: "cov-legion",
    title: "Legion",
    note: "Legion unit sprite concepts. Names come from the Leonardo file names.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/legion/02-1-militia-recruit-top-down-isometric-rts-sprite-ornate-futurism-style.jpg",
        alt: "1 — Militia Recruit",
        caption: "1 — Militia Recruit. Isometric RTS sprite concept. Collection name; Militia is the current slice unit.",
      },
      {
        src: "/wiki/images/leonardo/covenant/legion/03-3-wingframe-scouttopdown-isometric-rts-sprite-or-1.jpg",
        alt: "3 — WingFrame Scout",
        caption: "3 — WingFrame Scout. Isometric RTS sprite concept. Collection name; not locked to Silverwing.",
      },
      {
        src: "/wiki/images/leonardo/covenant/legion/04-2-artisan-buildertopdown-isometric-rts-sprite-or-0.jpg",
        alt: "2 — Artisan Builder",
        caption: "2 — Artisan Builder. Isometric RTS sprite concept. Collection name; Artisan is the current slice worker.",
      },
      {
        src: "/wiki/images/leonardo/covenant/legion/05-1-militia-recruittopdown-isometric-rts-sprite-or-7.jpg",
        alt: "1 — Militia Recruit, later take",
        caption: "1 — Militia Recruit, later take. Isometric RTS sprite concept, later take.",
      },
    ],
  },
  {
    id: "cov-legion-splash",
    title: "Legion — splash art",
    note: "Splash study from the Legion collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/legion/06-ultra-high-quality-cinematic-race-splash-artwork-of-th-1.jpg",
        alt: "Legion race splash study",
        caption: "Legion race splash study. Cinematic splash study from the Legion collection.",
      },
    ],
  },
  {
    id: "cov-legion-studies",
    title: "Legion — studies",
    note: "Modelling breakdowns: wings, and the body without the spear.",
    columns: 2,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/legion/00-just-the-wings-0.jpg",
        alt: "Legion wing study",
        caption: "Legion wing study. Wings isolated for modelling.",
      },
      {
        src: "/wiki/images/leonardo/covenant/legion/01-same-image-without-the-spear-0.jpg",
        alt: "Legion character study — without the spear",
        caption: "Legion character study — without the spear. Character study with the spear removed.",
      },
    ],
  },
  {
    id: "cov-legion-weapons",
    title: "Legion — weapons",
    note: "Builder hammer and spear studies.",
    columns: 2,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/legion/weapons/00-hammer-for-a-builder-unit-simple-and-functional-2.jpg",
        alt: "Builder hammer",
        caption: "Builder hammer. Weapon study — simple functional hammer for a builder unit.",
      },
      {
        src: "/wiki/images/leonardo/covenant/legion/weapons/01-full-length-spear-muted-silver-with-pale-blue-ac-2.jpg",
        alt: "Full-length silver spear",
        caption: "Full-length silver spear. Weapon study — muted silver spear with pale blue accents.",
      },
    ],
  },
  ],
  "ascendants": [
  {
    id: "asc-heroes",
    title: "Heroes",
    note: "Base hero sprite concepts. Not locked heroes.",
    columns: 2,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/ascendants/00-ascendant-female-base-herotopdown-isometric-rts-5.jpg",
        alt: "Ascendant female base hero",
        caption: "Ascendant female base hero. Female base hero — isometric RTS sprite concept. Not a locked hero.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/01-ascendant-male-base-herotopdown-isometric-rts-sp-2.jpg",
        alt: "Ascendant male base hero",
        caption: "Ascendant male base hero. Male base hero — isometric RTS sprite concept. Not a locked hero.",
      },
    ],
  },
  {
    id: "asc-units",
    title: "Units / roster sprites",
    note: "Collection sprite concepts. The Ascendant ladder is still unwritten, so these names stay collection names, not canon roster entries.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/ascendants/02-celestial-human-prince-epic-unittopdown-isometri-2.jpg",
        alt: "Celestial human Prince",
        caption: "Celestial human Prince. Epic unit sprite concept. The Ascendant roster is still unwritten, so this name is from the collection, not canon.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/03-variant-b-transformed-moonrage-titan-massive-p-1.jpg",
        alt: "Moonrage Titan, variant B",
        caption: "Moonrage Titan, variant B. Transformed Moonrage Titan — massive pale silver raging ape. Concept study.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/04-argent-kirin-sovereign-unique-large-monstertopd-3.jpg",
        alt: "Argent Kirin Sovereign",
        caption: "Argent Kirin Sovereign. Unique large monster sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/05-silver-phoenix-huge-flying-monstertopdown-isome-3.jpg",
        alt: "Silver Phoenix",
        caption: "Silver Phoenix. Huge flying monster sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/06-shadowcaller-adept-stealthinfiltrationtopdown-i-1.jpg",
        alt: "Shadowcaller Adept",
        caption: "Shadowcaller Adept. Stealth/infiltration sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/07-moonveil-sorcerer-spellcastertopdown-isometric-1.jpg",
        alt: "Moonveil Sorcerer",
        caption: "Moonveil Sorcerer. Spellcaster sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/08-moon-serpent-mid-flying-monstertopdown-isometri-2.jpg",
        alt: "Moon Serpent",
        caption: "Moon Serpent. Mid flying monster sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/09-moonstone-mangonel-siege-unittopdown-isometric-1.jpg",
        alt: "Moonstone Mangonel",
        caption: "Moonstone Mangonel. Siege unit sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/10-moon-lotus-priestess-healersupporttopdown-isome-0.jpg",
        alt: "Moon Lotus Priestess — healer/support",
        caption: "Moon Lotus Priestess — healer/support. Healer/support sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/11-moontouched-yaoguai-mid-ground-monstertopdown-i-1.jpg",
        alt: "Moon-Touched Yaoguai",
        caption: "Moon-Touched Yaoguai. Mid ground monster sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/12-jade-moon-arbalest-basic-ranged-unittopdown-iso-3.jpg",
        alt: "Jade Moon Arbalest",
        caption: "Jade Moon Arbalest. Basic ranged unit sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/13-moonjade-mason-small-buildertopdown-isometric-r-1.jpg",
        alt: "Moonjade Mason",
        caption: "Moonjade Mason. Small builder sprite concept. Collection name, not a written roster slot.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/14-moonfang-initiate-small-soldiertopdown-isometri-2.jpg",
        alt: "Moonfang Initiate",
        caption: "Moonfang Initiate. Small soldier sprite concept. Collection name, not a written roster slot.",
      },
    ],
  },
  {
    id: "asc-biome",
    title: "Biome and maps",
    note: "Moonlit landscape studies from the Ascendants collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/ascendants/15-a-colossal-arched-bridge-of-white-jade-and-gilde-2.jpg",
        alt: "White-jade arched bridge",
        caption: "White-jade arched bridge. Biome study — a colossal arched bridge of white jade and gilded rococo filigree over silver clouds.",
      },
      {
        src: "/Ascendants/Lucid_Realism_Vast_moonlit_battlefield_viewed_from_an_elevated_3_e80d9e9e-5a38-47e8-9c13-312b425620e6.jpg",
        alt: "Vast moonlit battlefield",
        caption: "Vast moonlit battlefield. Moonlit battlefield study already used as the Ascendant splash.",
      },
    ],
  },
  {
    id: "asc-splash",
    title: "Splash art",
    note: "Additional splash study from the Ascendants collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/ascendants/17-majestic-splash-background-for-an-rts-the-moonl-3.jpg",
        alt: "Moonlit stronghold splash",
        caption: "Moonlit stronghold splash. Splash study — the moonlit stronghold of the Lunar Were-Monkeys. Collection wording, not locked lore.",
      },
    ],
  },
  ],
  "astrals": [
  {
    id: "astr-heroes",
    title: "Heroes",
    note: "Astral hero sprite concepts. Not locked heroes.",
    columns: 2,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/astrals/03-astral-hero-male-wingless-armoredclothed-topdow-1.jpg",
        alt: "Astral hero, male, wingless",
        caption: "Astral hero, male, wingless. Male hero sprite concept, wingless, armored and clothed. Not a locked hero.",
      },
      {
        src: "/wiki/images/leonardo/astrals/04-astral-hero-male-wingless-armoredclothed-topdow-2.jpg",
        alt: "Astral hero, male, wingless, second take",
        caption: "Astral hero, male, wingless, second take. Male hero sprite concept, wingless. Second take. Not a locked hero.",
      },
      {
        src: "/wiki/images/leonardo/astrals/05-astral-hero-female-topdown-isometric-rts-sprite-0.jpg",
        alt: "Astral hero, female",
        caption: "Astral hero, female. Female hero sprite concept. Not a locked hero.",
      },
      {
        src: "/wiki/images/leonardo/astrals/06-astral-hero-male-topdown-isometric-rts-sprite-o-2.jpg",
        alt: "Astral hero, male",
        caption: "Astral hero, male. Male hero sprite concept. Not a locked hero.",
      },
    ],
  },
  {
    id: "astr-units",
    title: "Units / roster sprites",
    note: "Isometric sprite concepts. Where a collection name differs from the written filling, the caption says so.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/astrals/07-9harmonic-arcanist-spellcaster-topdown-isometri-5.jpg",
        alt: "9 — Harmonic Arcanist",
        caption: "9 — Harmonic Arcanist. Spellcaster sprite concept. Collection name Harmonic Arcanist; the written filling names this slot Aeolian Oracle.",
      },
      {
        src: "/wiki/images/leonardo/astrals/08-8crescendo-wing-topdown-isometric-rts-sprite-or-2.jpg",
        alt: "8 — Crescendo Wing",
        caption: "8 — Crescendo Wing. Crescendo Wing — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/09-11silent-note-topdown-isometric-rts-sprite-orna-2.jpg",
        alt: "11 — Silent Note",
        caption: "11 — Silent Note. Silent Note — isometric RTS sprite concept.",
      },
      {
        src: "/Astrals/HarmoniaPrime.jpg",
        alt: "14 — Harmonia Prime",
        caption: "14 — Harmonia Prime. Harmonia Prime. On-disk conductor study. Not locked as Maestro's Apex.",
      },
      {
        src: "/Astrals/HarmonicDevourer.jpg",
        alt: "13 — Harmonic Devourer",
        caption: "13 — Harmonic Devourer. Harmonic Devourer concept. Not an in-engine screenshot.",
      },
      {
        src: "/wiki/images/leonardo/astrals/12-12octave-serpent-topdown-isometric-rts-sprite-o-2.jpg",
        alt: "12 — Octave Serpent",
        caption: "12 — Octave Serpent. Octave Serpent — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/13-10overture-gate-topdown-isometric-rts-sprite-or-0.jpg",
        alt: "10 — Overture Gate",
        caption: "10 — Overture Gate. Overture Gate — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/14-7bassline-crawler-topdown-isometric-rts-sprite-2.jpg",
        alt: "7 — Bassline Crawler",
        caption: "7 — Bassline Crawler. Bassline Crawler — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/15-6chordweaver-topdown-isometric-rts-sprite-ornat-3.jpg",
        alt: "6 — Chordweaver",
        caption: "6 — Chordweaver. Chordweaver — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/16-aria-wisp-small-flying-unit-topdown-isometric-r-1.jpg",
        alt: "Aria Wisp — small flying unit",
        caption: "Aria Wisp — small flying unit. Small flying unit sprite concept. Collection name Aria Wisp; the written filling names this slot Nebula Sprite.",
      },
      {
        src: "/wiki/images/leonardo/astrals/17-resonant-fusilier-topdown-isometric-rts-sprite-0.jpg",
        alt: "Resonant Fusilier",
        caption: "Resonant Fusilier — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/18-harmonic-artisan-topdown-isometric-rts-sprite-o-1.jpg",
        alt: "Harmonic Artisan",
        caption: "Harmonic Artisan — isometric RTS sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/astrals/19-luminar-blades-topdown-isometric-rts-sprite-orn-4.jpg",
        alt: "Luminar Blades",
        caption: "Luminar Blades — isometric RTS sprite concept.",
      },
    ],
  },
  {
    id: "astr-studies",
    title: "Studies",
    note: "Cinematic illustrations of Luminar Blades.",
    columns: 2,
    frame: "16/10",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/astrals/00-epic-cinematic-illustration-of-luminar-blades-an-astral-warrior-agile.jpg",
        alt: "Luminar Blades — cinematic illustration",
        caption: "Luminar Blades — cinematic illustration. Cinematic illustration of Luminar Blades. Concept study, not an in-engine screenshot.",
      },
      {
        src: "/wiki/images/leonardo/astrals/01-epic-cinematic-illustration-of-luminar-blades-an-astral-warrior-agile.jpg",
        alt: "Luminar Blades — cinematic illustration, second take",
        caption: "Luminar Blades — cinematic illustration, second take. Cinematic illustration of Luminar Blades, second take. Concept study.",
      },
    ],
  },
  {
    id: "astr-biome",
    title: "Biome and maps",
    note: "The Celestial Veil biome study.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/astrals/02-astral-biome-the-celestial-veil-radiant-starinf-5.jpg",
        alt: "The Celestial Veil",
        caption: "The Celestial Veil. Astral biome study — radiant star-infused archipelagos in translucent atmosphere.",
      },
    ],
  },
  {
    id: "astr-splash",
    title: "Splash art",
    note: "Race splash studies from the Astrals collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/astrals/20-epic-rts-race-splash-background-ornate-rococofut-7.jpg",
        alt: "Astral race splash study",
        caption: "Astral race splash study. Epic RTS race splash background. Collection study.",
      },
      {
        src: "/Astrals/Lucid_Realism_Epic_RTS_race_splash_background_ornate_rococofut_5_97ff81e9-e4db-40ed-a830-f8f4d4622e2c.jpg",
        alt: "Astral race splash",
        caption: "Astral race splash. Epic RTS race splash already used on this page.",
      },
    ],
  },
  ],
  "zephyr": [
  {
    id: "zep-splash",
    title: "Splash art",
    note: "The only still in the Zephyr collection: a race splash study. The locked homeland aesthetic is Ochre Star-Sanctuary, filed on this race page.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/zephyr/00-winged-race-aboriginal-dot-painting-aesthetic-w-3.jpg",
        alt: "Sky kin of the Dreamtime",
        caption: "Sky kin of the Dreamtime. Race splash study — winged race, Aboriginal dot-painting aesthetic and weather magic. Collection wording. Earlier study; the locked homeland palette is Ochre Star-Sanctuary.",
      },
    ],
  },
  ],
  "cepharion": [
  {
    id: "ceph-units",
    title: "Units / roster sprites",
    note: "Isometric sprite concepts for the Cepharim filling. The Skykraken painting still reads larger than the hatchling slot. Pearlspinner is not in this collection.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/cepharim/01-11-shadowcurrent-camouflaged-stalker-body-shiftin-2.jpg",
        alt: "11 — Shadowcurrent",
        caption: "11 — Shadowcurrent. Camouflaged stalker sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/02-12-atlas-abyssborn-titanic-humanoid-oceanborn-gia-5.jpg",
        alt: "12 — Atlas Abyssborn",
        caption: "12 — Atlas Abyssborn. Titanic oceanborn giant sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/03-14-poseidons-betrayer-titanic-squid-gods-champion-3.jpg",
        alt: "14 — Poseidon's Betrayer",
        caption: "14 — Poseidon's Betrayer. Epic unit sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/04-6-brinesibyl-rts-unit-cloaked-oracle-draped-in-ke-5.jpg",
        alt: "6 — Brine-Sibyl",
        caption: "6 — Brine-Sibyl. Cloaked oracle sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/05-9-cyclotent-human-rts-unit-eyes-glowing-with-corr-2.jpg",
        alt: "9 — Cyclotent",
        caption: "9 — Cyclotent. Spellcaster sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/06-13-aetherosquid-huge-sixwinged-angelic-squid-corr-0.jpg",
        alt: "13 — Aetherosquid",
        caption: "13 — Aetherosquid. Huge six-winged squid sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/07-10-drowned-choir-trio-of-spectral-sirens-bound-by-0.jpg",
        alt: "10 — Drowned Choir",
        caption: "10 — Drowned Choir. Trio of spectral sirens sprite concept.",
      },
      {
        src: "/Cepharim/SkyKraken.jpg",
        alt: "8 — Skykraken",
        caption: "8 — Skykraken. Skykraken concept. The roster slot is the hatchling; this study reads larger.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/09-7-bathysphere-ram-massive-armored-squid-inside-a-3.jpg",
        alt: "7 — Bathysphere Ram",
        caption: "7 — Bathysphere Ram. Armored squid inside a sphere — siege sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/10-6-brinesibyl-cloaked-oracle-draped-in-kelplike-si-3.jpg",
        alt: "6 — Brine-Sibyl, second take",
        caption: "6 — Brine-Sibyl, second take. Cloaked oracle sprite concept, second take.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/11-5-charybdis-spawn-tentacled-behemoth-enormous-vor-2.jpg",
        alt: "5 — Charybdis Spawn",
        caption: "5 — Charybdis Spawn. Tentacled behemoth sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/12-1-an-abyssal-warrior-armored-in-barnaclecrusted-b-0.jpg",
        alt: "1 — Abyssal warrior",
        caption: "1 — Abyssal warrior. Barnacle-armored warrior sprite concept. The written filling names this slot Abyssknight Whelp.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/13-4-nerite-boltspitter-nautilusshell-archer-crystal-3.jpg",
        alt: "4 — Nerite Boltspitter",
        caption: "4 — Nerite Boltspitter. Nautilus-shell archer sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/14-3-jetfin-scout-agile-humanoid-scout-with-squid-fi-1.jpg",
        alt: "3 — Jetfin Scout",
        caption: "3 — Jetfin Scout. Agile scout with squid fins — sprite concept.",
      },
    ],
  },
  {
    id: "ceph-biome",
    title: "Biome and maps",
    note: "The Abyssal Reach biome study.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/cepharim/00-cepharion-biome-the-abyssal-reach-topdown-world-4.jpg",
        alt: "The Abyssal Reach",
        caption: "The Abyssal Reach. Cepharion biome study — top-down world map.",
      },
    ],
  },
  {
    id: "ceph-splash",
    title: "Splash art",
    note: "Race splash study from the Cepharim collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/cepharim/15-abyssal-inkborn-masters-of-the-voided-seas-promp-3.jpg",
        alt: "Abyssal Inkborn splash",
        caption: "Abyssal Inkborn splash. Race splash study. Collection title “Abyssal Inkborn — Masters of the voided seas”; the people on this wiki is the Cepharion.",
      },
    ],
  },
  ],
  "luminarchs": [
  {
    id: "lum-units",
    title: "Units / roster sprites",
    note: "Isometric sprite concepts for the written Luminarch filling. Reliquary Bearer and Night Eclipse Dragon are not in this collection.",
    columns: 3,
    frame: "1/1",
    fit: "contain",
    items: [
      {
        src: "/wiki/images/leonardo/luminarchs/01-14the-umbral-hierophant-epic-unittopdown-isomet-0.jpg",
        alt: "14 — The Umbral Hierophant",
        caption: "14 — The Umbral Hierophant. Epic unit sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/02-12ereshkigals-warden-unique-large-monstertopdow-0.jpg",
        alt: "12 — Ereshkigal's Warden",
        caption: "12 — Ereshkigal's Warden. Unique large monster sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/03-11shade-stalker-stealthinfiltrationtopdown-isom-1.jpg",
        alt: "11 — Shade Stalker",
        caption: "11 — Shade Stalker. Stealth/infiltration sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/04-10eidolon-binder-summonertopdown-isometric-rts-3.jpg",
        alt: "10 — Eidolon Binder",
        caption: "10 — Eidolon Binder. Summoner sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/05-9glass-seer-spellcastertopdown-isometric-rts-sp-2.jpg",
        alt: "9 — Glass Seer",
        caption: "9 — Glass Seer. Spellcaster sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/06-8cindermoth-midsized-flying-monstertopdown-isom-3.jpg",
        alt: "8 — Cindermoth",
        caption: "8 — Cindermoth. Mid-sized flying monster sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/07-7obsidian-colossus-siege-ground-unittopdown-iso-1.jpg",
        alt: "7 — Obsidian Colossus",
        caption: "7 — Obsidian Colossus. Siege ground unit sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/08-5chiaroscuro-behemoth-midsized-ground-monsterto-2.jpg",
        alt: "5 — Chiaroscuro Behemoth",
        caption: "5 — Chiaroscuro Behemoth. Mid-sized ground monster sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/09-4shardcaster-basic-rangedtopdown-isometric-rts-1.jpg",
        alt: "4 — Shardcaster",
        caption: "4 — Shardcaster. Basic ranged sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/10-3starved-harrier-small-flying-unittopdown-isome-1.jpg",
        alt: "3 — Starved Harrier",
        caption: "3 — Starved Harrier. Small flying unit sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/11-2mirrorwright-small-buildertopdown-isometric-rt-3.jpg",
        alt: "2 — Mirrorwright",
        caption: "2 — Mirrorwright. Small builder sprite concept.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/12-1gloomblade-initiate-small-soldiertopdown-isome-3.jpg",
        alt: "1 — Gloomblade Initiate",
        caption: "1 — Gloomblade Initiate. Small soldier sprite concept.",
      },
    ],
  },
  {
    id: "lum-biome",
    title: "Biome and maps",
    note: "The Shattered Radiance biome study.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/luminarchs/00-luminarch-biome-the-shattered-radiance-topdown-5.jpg",
        alt: "The Shattered Radiance",
        caption: "The Shattered Radiance. Luminarch biome study — top-down world map.",
      },
    ],
  },
  {
    id: "lum-splash",
    title: "Splash art",
    note: "Race splash study from the Luminarchs collection.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/luminarchs/13-epic-rts-race-splash-background-ornate-rococofut-2.jpg",
        alt: "Luminarch race splash",
        caption: "Luminarch race splash. Epic RTS race splash background. Collection study.",
      },
    ],
  },
  ]
};

/** Biome studies cross-linked from the maps page. */
export const mapBiomeSections: LeonardoGallerySection[] = [
  {
    id: "map-biomes",
    title: "Biome studies — Leonardo collection",
    note: "Top-down biome and landscape studies from the race collections. These are concept maps, not the hand-drawn campaign maps above.",
    columns: 2,
    frame: "16/9",
    fit: "cover",
    items: [
      {
        src: "/wiki/images/leonardo/covenant/00-covenant-biome-the-sanctified-expanse-futuristi-2.jpg",
        alt: "The Sanctified Expanse",
        caption: "The Sanctified Expanse. Covenant biome study — futuristic divine-war landscape.",
      },
      {
        src: "/wiki/images/leonardo/covenant/01-covenant-biome-the-sanctified-expanse-futuristi-5.jpg",
        alt: "The Sanctified Expanse, second take",
        caption: "The Sanctified Expanse, second take. Covenant biome study, second take.",
      },
      {
        src: "/wiki/images/leonardo/astrals/02-astral-biome-the-celestial-veil-radiant-starinf-5.jpg",
        alt: "The Celestial Veil",
        caption: "The Celestial Veil. Astral biome study — radiant star-infused archipelagos in translucent atmosphere.",
      },
      {
        src: "/wiki/images/leonardo/cepharim/00-cepharion-biome-the-abyssal-reach-topdown-world-4.jpg",
        alt: "The Abyssal Reach",
        caption: "The Abyssal Reach. Cepharion biome study — top-down world map.",
      },
      {
        src: "/wiki/images/leonardo/luminarchs/00-luminarch-biome-the-shattered-radiance-topdown-5.jpg",
        alt: "The Shattered Radiance",
        caption: "The Shattered Radiance. Luminarch biome study — top-down world map.",
      },
      {
        src: "/wiki/images/leonardo/ascendants/15-a-colossal-arched-bridge-of-white-jade-and-gilde-2.jpg",
        alt: "White-jade arched bridge",
        caption: "White-jade arched bridge. Biome study — a colossal arched bridge of white jade and gilded rococo filigree over silver clouds.",
      },
      {
        src: "/Ascendants/Lucid_Realism_Vast_moonlit_battlefield_viewed_from_an_elevated_3_e80d9e9e-5a38-47e8-9c13-312b425620e6.jpg",
        alt: "Vast moonlit battlefield",
        caption: "Vast moonlit battlefield. Moonlit battlefield study already used as the Ascendant splash.",
      },
    ],
  }
];

export const allLeonardoSrcs: string[] = [
  ...studioLeonardoSections,
  ...Object.values(raceLeonardoSections).flat(),
  ...mapBiomeSections,
].flatMap((section) => section.items.map((item) => item.src));

export function leonardoCountForRace(slug: RaceSlug): number {
  return raceLeonardoSections[slug].reduce((n, section) => n + section.items.length, 0);
}
