import Link from "next/link";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  canonClasses,
  heroIntro,
  heroRaces,
  heroStats,
  ideationCaveats,
  ideationKits,
  ideationRoster,
} from "@/content/wiki/heroes";

export const metadata = { title: "Heroes" };

export default function HeroesPage() {
  return (
    <WikiShell title="Heroes" eyebrow="WIKI">
      <Prose>
        {heroIntro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Prose>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-4xl">Hero races</h2>
        <p className="font-reading mb-6 max-w-2xl text-sm leading-relaxed text-white/60">
          Covenant is one base race with two hero races. Astrals are a base
          race and are not on this list.
        </p>
        <ul className="flex flex-col gap-3">
          {heroRaces.map((row) => (
            <li key={row.slug}>
              <Link
                href={`/wiki/races/${row.slug}`}
                className="block border border-white/10 bg-black/20 p-4 transition-colors hover:border-accent/40"
              >
                <div className="mb-1 flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-lg">{row.people}</h3>
                  <p className="text-[10px] tracking-wide text-accent uppercase">
                    {row.heroes}
                  </p>
                </div>
                <p className="font-reading text-sm leading-relaxed text-white/65">
                  {row.note}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-4xl">Stats</h2>
        <p className="font-reading mb-4 text-sm text-white/60">Five stats.</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {heroStats.map((stat) => (
            <li
              key={stat}
              className="border border-white/10 bg-black/20 px-4 py-3 text-sm"
            >
              {stat}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-4xl">Classes</h2>
        <Prose>
          <p>
            This is the class list from the hero definition. Primary stats sit
            on each name. The angels&apos; school trains Paladins. The
            demons&apos; school trains Warlocks.
          </p>
        </Prose>
        <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {canonClasses.map((cls) => (
            <li
              key={cls.name}
              className="border border-white/10 bg-black/20 p-4"
            >
              <h3 className="text-lg">{cls.name}</h3>
              <p className="mt-1 text-[10px] tracking-wide text-accent uppercase">
                {cls.stats}
              </p>
              <p className="font-reading mt-2 text-sm leading-relaxed text-white/70">
                {cls.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border border-dashed border-accent/40 bg-black/25 p-5 md:p-7">
        <p className="mb-2 text-[10px] tracking-[0.18em] text-accent uppercase">
          Ideation · not in code
        </p>
        <h2 className="mb-4 text-2xl md:text-4xl">Later class pass</h2>
        <Prose>
          {ideationCaveats.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>

        <h3 className="mt-10 mb-4 text-xl">Roster in that pass</h3>
        <ul className="flex flex-col gap-2">
          {ideationRoster.map((row) => (
            <li
              key={row.name}
              className="border border-white/10 bg-black/20 px-4 py-3"
            >
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h4 className="text-base">{row.name}</h4>
                <p className="font-reading text-xs text-white/45">{row.flavor}</p>
              </div>
              <p className="font-reading mt-1 text-sm text-white/70">{row.role}</p>
            </li>
          ))}
        </ul>

        {ideationKits.map((kit) => (
          <article key={kit.name} className="mt-12">
            <h3 className="text-2xl">{kit.name}</h3>
            {kit.aka ? (
              <p className="mt-1 text-[10px] tracking-wide text-white/45 uppercase">
                {kit.aka}
              </p>
            ) : null}
            <div className="mt-4">
              <Prose>
                {kit.summary.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Prose>
            </div>
            <h4 className="mt-6 mb-3 text-lg">
              {kit.name === "Darkblade" ? "Skills" : "Spells"}
            </h4>
            <dl className="flex flex-col gap-2">
              {kit.spells.map((spell) => (
                <div
                  key={spell.name}
                  className="border border-white/10 bg-black/20 px-4 py-3"
                >
                  <dt className="text-sm">{spell.name}</dt>
                  <dd className="font-reading mt-1 text-sm leading-relaxed text-white/70">
                    {spell.effect}
                  </dd>
                </div>
              ))}
            </dl>
            <h4 className="mt-6 mb-3 text-lg">Play</h4>
            <Prose>
              {kit.play.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="border border-white/10 bg-black/20 p-4">
                <p className="text-[10px] tracking-wide text-accent uppercase">
                  Strengths
                </p>
                <p className="font-reading mt-2 text-sm leading-relaxed text-white/75">
                  {kit.strengths}
                </p>
              </div>
              <div className="border border-white/10 bg-black/20 p-4">
                <p className="text-[10px] tracking-wide text-accent uppercase">
                  Weaknesses
                </p>
                <p className="font-reading mt-2 text-sm leading-relaxed text-white/75">
                  {kit.weaknesses}
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </WikiShell>
  );
}
