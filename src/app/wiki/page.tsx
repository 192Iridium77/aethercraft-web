import Link from "next/link";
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
    body: "Hero races, five stats, and the class list. A later ideation pass is marked as not in code.",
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
    body: "Title screen shells, match HUD, build tray, cursor attempts, and chrome refs.",
  },
  {
    href: "/wiki/maps",
    label: "Maps",
    body: "Campaign maps. The Covenant opens into its lands.",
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
      </Prose>
      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="block border border-white/10 bg-black/20 p-5 transition-colors hover:border-accent/50"
            >
              <h2 className="mb-2 text-xl md:text-2xl">{s.label}</h2>
              <p className="font-reading text-sm text-white/60">{s.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </WikiShell>
  );
}
