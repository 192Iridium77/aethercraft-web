import type { Metadata } from "next";
import Link from "next/link";
import { WikiCard } from "@/components/ui/WikiCard";
import { LeonardoGalleries } from "@/components/wiki/LeonardoGalleries";
import { WikiShell } from "@/components/wiki/WikiShell";
import { Prose } from "@/components/wiki/Prose";
import { studioLeonardoSections } from "@/content/wiki/leonardo";
import { races } from "@/content/wiki/races";

export const metadata: Metadata = {
  alternates: { canonical: "/wiki" },
};

const sections = [
  {
    href: "/wiki/races",
    label: "Races",
    body: "Six peoples. Covenant, Astrals, Zephyr, Cepharion, and Luminarchs are filled. The Ascendant roster is still open. The Zepharite homeland aesthetic and fourteen-unit roster are locked.",
  },
  {
    href: "/wiki/units",
    label: "Units",
    body: "Covenant models, plus the Astral, Zepharite, Cepharion, and Luminarch ladders. Empty art slots mark missing stills.",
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
    body: "Campaign maps. The Covenant opens into its lands. Zepharite homeland biomes follow the 27 December 2026 lock. Campaigns List is four cards plus a detail panel.",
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

      <section className="mt-16">
        <h2 className="mb-4 text-2xl md:text-4xl">Race galleries</h2>
        <p className="mb-6 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
          Leonardo.Ai collection art for each people lives on that race page.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {races.map((race) => (
            <li key={race.slug}>
              <Link
                href={`/wiki/races/${race.slug}`}
                className="text-sm text-aether transition-colors hover:text-white"
              >
                {race.name} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="mb-4 text-2xl md:text-4xl">
          Studio art — Leonardo collection
        </h2>
        <p className="mb-10 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
          Logos, wordmarks, UI studies, and title-screen concepts from the
          AetherCraft collection. The same set is filed on the Interface page.
        </p>
        <LeonardoGalleries sections={studioLeonardoSections} />
      </section>
    </WikiShell>
  );
}
