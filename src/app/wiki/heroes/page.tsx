import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import { WikiButton } from "@/components/ui/WikiButton";
import { WikiCard } from "@/components/ui/WikiCard";
import { HudConceptCard } from "@/components/wiki/HudMockup";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import { characterCreationLocked } from "@/content/wiki/hud";
import {
  canonClasses,
  heroCustomizationNote,
  heroIntro,
  heroRaces,
  heroStats,
  ideationCaveats,
  ideationKits,
  ideationRoster,
} from "@/content/wiki/heroes";

export const metadata = {
  title: "Heroes",
  alternates: { canonical: "/wiki/heroes" },
};

export default function HeroesPage() {
  return (
    <WikiShell title="Heroes" eyebrow="WIKI">
      <Prose>
        {heroIntro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Prose>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-4xl">Character Creation</h2>
        <Prose>
          {heroCustomizationNote.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
        <div className="mt-6">
          <HudConceptCard concept={characterCreationLocked} />
        </div>
        <p className="mt-4">
          <WikiButton href="/wiki/interface" variant="ghost">
            Interface notes
          </WikiButton>
        </p>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-4xl">Hero races</h2>
        <p className="font-reading mb-6 max-w-2xl text-sm leading-relaxed text-white/60">
          Covenant is one base race with two hero races. Astrals are a base
          race and are not on this list.
        </p>
        <ul className="flex flex-col gap-3">
          {heroRaces.map((row) => (
            <li key={row.slug}>
              <WikiCard href={`/wiki/races/${row.slug}`} className="p-4">
                <div className="mb-1 flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-lg">{row.people}</h3>
                  <WikiBadge>{row.heroes}</WikiBadge>
                </div>
                <p className="font-reading text-sm leading-relaxed text-white/65">
                  {row.note}
                </p>
              </WikiCard>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-4xl">Stats</h2>
        <p className="font-reading mb-4 text-sm text-white/60">Five stats.</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {heroStats.map((stat) => (
            <li key={stat}>
              <GlassPanel className="px-4 py-3 text-sm">{stat}</GlassPanel>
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
            <li key={cls.name}>
              <GlassPanel className="p-4">
                <h3 className="text-lg">{cls.name}</h3>
                <p className="mt-2">
                  <WikiBadge>{cls.stats}</WikiBadge>
                </p>
                <p className="font-reading mt-2 text-sm leading-relaxed text-white/70">
                  {cls.body}
                </p>
              </GlassPanel>
            </li>
          ))}
        </ul>
      </section>

      <GlassPanel dashed className="mt-16 p-5 md:p-7">
        <p className="mb-2">
          <WikiBadge tone="violet">Ideation · not in code</WikiBadge>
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
            <li key={row.name}>
              <GlassPanel diamonds={false} className="px-4 py-3">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h4 className="text-base">{row.name}</h4>
                  <p className="font-reading text-xs text-white/45">{row.flavor}</p>
                </div>
                <p className="font-reading mt-1 text-sm text-white/70">{row.role}</p>
              </GlassPanel>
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
                <GlassPanel
                  key={spell.name}
                  diamonds={false}
                  className="px-4 py-3"
                >
                  <dt className="text-sm">{spell.name}</dt>
                  <dd className="font-reading mt-1 text-sm leading-relaxed text-white/70">
                    {spell.effect}
                  </dd>
                </GlassPanel>
              ))}
            </dl>
            <h4 className="mt-6 mb-3 text-lg">Play</h4>
            <Prose>
              {kit.play.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Prose>
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              <GlassPanel className="p-4">
                <p className="font-reading text-[10px] tracking-[0.14em] text-aether uppercase">
                  Strengths
                </p>
                <p className="font-reading mt-2 text-sm leading-relaxed text-white/75">
                  {kit.strengths}
                </p>
              </GlassPanel>
              <GlassPanel className="p-4">
                <p className="font-reading text-[10px] tracking-[0.14em] text-aether uppercase">
                  Weaknesses
                </p>
                <p className="font-reading mt-2 text-sm leading-relaxed text-white/75">
                  {kit.weaknesses}
                </p>
              </GlassPanel>
            </div>
          </article>
        ))}
      </GlassPanel>
    </WikiShell>
  );
}
