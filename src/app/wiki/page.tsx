import { WikiCard } from "@/components/ui/WikiCard";
import { WikiShell } from "@/components/wiki/WikiShell";
import { Prose } from "@/components/wiki/Prose";

const sections = [
  {
    href: "/wiki/races",
    label: "Races",
    body: "Six peoples. Covenant, Astrals, Cepharion, and Luminarchs are filled. Ascendant and Zephyr rosters are still open.",
  },
  {
    href: "/wiki/units",
    label: "Units",
    body: "Covenant models, plus the Astral, Cepharion, and Luminarch ladders. Empty art slots mark missing stills.",
  },
  {
    href: "/wiki/heroes",
    label: "Heroes",
    body: "Hero races, five stats, and the class list. Character Creation Option A is locked. A later ideation pass is marked as not in code.",
  },
  {
    href: "/wiki/buildings",
    label: "Buildings",
    body: "The shared eleven-slot ladder, then the Covenant Legion and Demonic galleries.",
  },
  {
    href: "/wiki/lore",
    label: "Lore",
    body: "Aether, density, why the peoples fight, and how a match plays.",
  },
  {
    href: "/wiki/interface",
    label: "Interface",
    body: "Title screen shells, Character Creation, Campaigns List, match HUD, build tray, cursor attempts, and chrome refs.",
  },
  {
    href: "/wiki/maps",
    label: "Maps",
    body: "Campaign maps. The Covenant opens into its lands. Campaigns List is four cards plus a detail panel.",
  },
  {
    href: "/wiki/demos",
    label: "Demos",
    body: "Animation, sound, and VFX boards for look-and-feel iteration.",
  },
];

export default function WikiHomePage() {
  return (
    <WikiShell title="Internal wiki" eyebrow="DEVELOPMENT">
      <Prose>
        <p>
          Iterate on look, units, story, lore, animations, sound, and VFX in
          the browser. Not linked from the marketing site. Crawlers are told
          not to index.
        </p>
        <p>
          Wiki chrome follows the locked AetherCraft UI: void plate, dark slate
          glass, silver hairline borders, cyan aether glow, and violet crystal
          accents.
        </p>
      </Prose>
      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <li key={s.href}>
            <WikiCard href={s.href}>
              <h2 className="mb-2 text-xl md:text-2xl">{s.label}</h2>
              <p className="font-reading text-sm text-white/60">{s.body}</p>
            </WikiCard>
          </li>
        ))}
      </ul>
    </WikiShell>
  );
}
