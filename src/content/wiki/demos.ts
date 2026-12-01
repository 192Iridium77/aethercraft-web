export type DemoKind = "animations" | "sounds" | "vfx";

export type DemoClip = {
  src: string;
  poster?: string;
  title: string;
  caption?: string;
};

export type DemoEntry = {
  id: string;
  kind: DemoKind;
  title: string;
  status: "placeholder" | "still" | "clip";
  body: string;
  mediaSrc?: string;
  mediaAlt?: string;
  clips?: DemoClip[];
};

export const demos: DemoEntry[] = [
  {
    id: "artisan-idle",
    kind: "animations",
    title: "Artisan — idle",
    status: "still",
    body: "Idle pose. Replace with a looping clip when cut.",
    mediaSrc: "/wiki/units/artisan-idle.png",
    mediaAlt: "Artisan idle still",
  },
  {
    id: "artisan-walk",
    kind: "animations",
    title: "Artisan — walk",
    status: "still",
    body: "Walk cycle still. Target: side-by-side clip with foot plant readability.",
    mediaSrc: "/wiki/units/artisan-walk.png",
    mediaAlt: "Artisan walk still",
  },
  {
    id: "artisan-harvest",
    kind: "animations",
    title: "Artisan — harvest",
    status: "still",
    body: "Harvest strike into an aether node. Hammer timing is the feel target.",
    mediaSrc: "/wiki/units/artisan-harvest.png",
    mediaAlt: "Artisan harvest still",
  },
  {
    id: "mauler-alert",
    kind: "animations",
    title: "Mauler — alert / ready",
    status: "still",
    body: "Alert pose. The sweep is the next board, live from the marketing clips.",
    mediaSrc: "/wiki/units/mauler-alert.png",
    mediaAlt: "Mauler alert pose",
  },
  {
    id: "mauler-reckoning",
    kind: "animations",
    title: "Mauler — Reckoning sweep",
    status: "clip",
    body: "Live clips from the marketing post. The queued Militia walk is the approach. Reckoning is the chop that answers them. Harpy flight, sounds, and VFX on the other boards stay empty until their own media lands.",
    clips: [
      {
        src: "/blog/mauler-orders.mp4",
        poster: "/blog/mauler-orders.jpg",
        title: "Eight Militia on a queued move",
        caption:
          "Eight Militia, selected, on a queued path, then attack-move. This is the approach, not the sweep.",
      },
      {
        src: "/blog/mauler-reckoning.mp4",
        poster: "/blog/mauler-reckoning.jpg",
        title: "A Mauler clears eight Militia with Reckoning",
        caption:
          "Reckoning fills while the Mauler is hit. The next swing clears the arc, and the meter resets.",
      },
    ],
  },
  {
    id: "harpy-flight",
    kind: "animations",
    title: "Harpy — flight",
    status: "placeholder",
    body: "Waiting on a flight recording. Wing beat and spear trail readability.",
  },
  {
    id: "aether-harvest-hum",
    kind: "sounds",
    title: "Aether harvest hum",
    status: "placeholder",
    body: "Low coil / free-energy machine tone while Artisans pull from a node. Drop a short loop here.",
  },
  {
    id: "militia-train",
    kind: "sounds",
    title: "Barracks train confirm",
    status: "placeholder",
    body: "UI + forge-bay confirm when paying 50 aether to start a 30s train.",
  },
  {
    id: "reckoning-impact",
    kind: "sounds",
    title: "Reckoning impact",
    status: "placeholder",
    body: "Heavy sweep hit — metal and debt answered, not rage. Layer later.",
  },
  {
    id: "spire-bolt",
    kind: "vfx",
    title: "Silent Spire bolt",
    status: "placeholder",
    body: "Pale energy bolt from Spire turrets. Pool a shared material; no real-time light on the projectile.",
  },
  {
    id: "reckoning-arc",
    kind: "vfx",
    title: "Reckoning sweep arc",
    status: "placeholder",
    body: "Directional ~120° telegraph so clustered Militia deaths read as intentional.",
  },
  {
    id: "aether-node-glow",
    kind: "vfx",
    title: "Aether node leak",
    status: "placeholder",
    body: "Ground leak / zero-point harvester glow. Concept art exists under Assets/Images in the AI repo.",
  },
];

export function demosByKind(kind: DemoKind): DemoEntry[] {
  return demos.filter((d) => d.kind === kind);
}

export const demoKindMeta: Record<
  DemoKind,
  { title: string; eyebrow: string; intro: string }
> = {
  animations: {
    title: "Animations",
    eyebrow: "DEMOS",
    intro:
      "Visual motion boards for units and abilities. Stills first; clips replace placeholders as they are cut.",
  },
  sounds: {
    title: "Sounds",
    eyebrow: "DEMOS",
    intro:
      "Audio targets for harvest, training, combat, and UI. Panels stay empty until loops land in public/wiki.",
  },
  vfx: {
    title: "VFX",
    eyebrow: "DEMOS",
    intro:
      "Readable combat and resource effects. Prefer pooled materials and clear telegraphs over spectacle noise.",
  },
};
