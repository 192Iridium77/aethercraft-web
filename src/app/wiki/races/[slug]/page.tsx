import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import { ArtGallery } from "@/components/wiki/ArtGallery";
import { ArtSlot } from "@/components/wiki/ArtSlot";
import { LeonardoGalleries } from "@/components/wiki/LeonardoGalleries";
import { LockedHeroUnits } from "@/components/wiki/LockedHeroUnits";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  leonardoCountForRace,
  raceLeonardoSections,
} from "@/content/wiki/leonardo";
import { lockedHeroesForRace } from "@/content/wiki/lockedHeroes";
import { getAllRaceSlugs, getRace, type Race } from "@/content/wiki/races";
import { getUnitsForRace } from "@/content/wiki/units";

type Props = { params: Promise<{ slug: string }> };

const statusLabel: Record<Race["status"], string> = {
  deep: "Deep",
  stub: "Stub",
  open: "Roster open",
};

export async function generateStaticParams() {
  return getAllRaceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const race = getRace(slug);
  return {
    title: race?.name ?? "Race",
    alternates: { canonical: `/wiki/races/${slug}` },
  };
}

export default async function RacePage({ params }: Props) {
  const { slug } = await params;
  const race = getRace(slug);
  if (!race) notFound();
  const units = getUnitsForRace(race.slug);
  const leonardoSections = raceLeonardoSections[race.slug];
  const lockedHeroes = lockedHeroesForRace(race.slug);
  const hasArt =
    Boolean(race.portrait) ||
    Boolean(race.gallery?.length) ||
    Boolean(race.artSlots?.length);

  return (
    <WikiShell title={race.name} eyebrow="RACE">
      <p className="mb-8 max-w-2xl text-sm text-white/70 md:text-base">
        {race.tagline}
      </p>
      <p className="mb-8 flex flex-wrap items-center gap-2 text-xs tracking-wide text-white/40">
        <span>HERO LIST · {race.heroList}</span>
        <WikiBadge tone="chrome">{statusLabel[race.status]}</WikiBadge>
      </p>

      {race.splash ? (
        <GlassPanel className="relative mb-12 aspect-[21/9] w-full overflow-hidden bg-plate">
          <Image
            src={race.splash}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-transparent to-transparent" />
        </GlassPanel>
      ) : (
        <div className="mb-12">
          <ArtSlot
            frame="21/9"
            label={`${race.name} splash`}
            note="No race splash is on disk yet. Drop a wide still in public/ and set splash."
          />
        </div>
      )}

      <Prose>
        {race.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Prose>

      {race.palette && race.palette.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-2xl md:text-4xl">Sampled palette</h2>
          <p className="mb-6 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
            Tokens sampled from the locked Ochre Star-Sanctuary plate. These
            colours are the primary homeland and unit palette.
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {race.palette.map((token) => (
              <li key={token.hex}>
                <GlassPanel
                  diamonds={false}
                  className="flex items-center gap-3 px-3 py-3"
                >
                  <span
                    className="h-10 w-10 shrink-0 rounded-sm border border-[rgba(208,212,222,0.35)]"
                    style={{ backgroundColor: token.hex }}
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm">{token.name}</p>
                    <p className="font-reading text-xs tracking-wide text-white/50 uppercase">
                      {token.hex}
                    </p>
                  </div>
                </GlassPanel>
              </li>
            ))}
          </ul>
        </section>
      )}

      {race.subraces && race.subraces.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 text-2xl md:text-4xl">Subraces</h2>
          <div className="grid grid-cols-1 gap-4">
            {race.subraces.map((s) => (
              <GlassPanel key={s.name} className="p-5">
                <h3 className="mb-2 text-lg">{s.name}</h3>
                <p className="font-reading text-sm leading-relaxed text-white/70">
                  {s.body}
                </p>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}

      {race.sections?.map((section) => (
        <section key={section.title} className="mt-14">
          <h2 className="mb-4 text-2xl md:text-4xl">{section.title}</h2>
          <Prose>
            {section.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Prose>
        </section>
      ))}

      {lockedHeroes.map((group) => (
        <LockedHeroUnits key={group.title} group={group} />
      ))}

      {race.heroOptions && race.heroOptions.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-2xl md:text-4xl">Seraphim hero options</h2>
          <p className="mb-6 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
            Six body studies for the Seraphim hero. Three male, three female.
            These are earlier studies superseded by the locked Seraphim heroes
            above.
          </p>
          <ArtGallery
            items={race.heroOptions}
            columns={3}
            frame="16/9"
            fit="contain"
          />
        </section>
      )}

      {hasArt && (
        <section className="mt-14">
          <h2 className="mb-6 text-2xl md:text-4xl">Art</h2>
          {race.portrait ? (
            <figure className="mb-6 max-w-xs">
              <GlassPanel className="relative aspect-[3/4] w-full overflow-hidden bg-plate">
                <Image
                  src={race.portrait}
                  alt={race.portraitCaption ?? `${race.name} portrait study`}
                  fill
                  className="object-contain"
                  sizes="320px"
                />
              </GlassPanel>
              <figcaption className="font-reading mt-2 text-xs text-white/50">
                {race.portraitCaption ?? "Portrait study"}
              </figcaption>
            </figure>
          ) : null}
          {race.gallery && race.gallery.length > 0 ? (
            <ArtGallery items={race.gallery} />
          ) : null}
          {race.artSlots && race.artSlots.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {race.artSlots.map((slot) => (
                <ArtSlot key={slot.label} label={slot.label} note={slot.note} />
              ))}
            </div>
          ) : null}
        </section>
      )}

      {leonardoSections.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-2xl md:text-4xl">
            Leonardo collection
          </h2>
          <p className="mb-10 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
            {leonardoCountForRace(race.slug)} stills from the Leonardo.Ai
            collection for this people. Concept art and sprite studies, not
            locked in-engine screenshots.
          </p>
          <LeonardoGalleries sections={leonardoSections} />
        </section>
      )}

      <section className="mt-14">
        <h2 className="mb-6 text-2xl md:text-4xl">Units</h2>
        {race.roster === "unwritten" ? (
          <GlassPanel dashed className="p-5">
            <p className="mb-2">
              <WikiBadge>Roster still to be written</WikiBadge>
            </p>
            <p className="font-reading mt-3 text-sm leading-relaxed text-white/70">
              The shared fourteen-slot ladder has no {race.name} names yet.
              Unit pages for this people are not listed, so nothing here can be
              mistaken for canon.
            </p>
          </GlassPanel>
        ) : (
          <ul className="flex flex-col gap-2">
            {units.map((u) => (
              <li key={u.slug}>
                <Link
                  href={`/wiki/units/${u.slug}`}
                  className="text-aether transition-colors hover:text-white"
                >
                  {u.ladder ? `${u.ladder}. ` : ""}
                  {u.name}
                </Link>
                <span className="font-reading text-sm text-white/40">
                  {" "}
                  — {u.tagline}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          <Link
            href={
              race.slug === "covenant"
                ? "/wiki/buildings#covenant"
                : "/wiki/buildings#ladder"
            }
            className="text-sm text-white/50 transition-colors hover:text-white"
          >
            {race.slug === "covenant"
              ? "Covenant buildings →"
              : "Shared building ladder →"}
          </Link>
          <Link
            href="/wiki/heroes"
            className="text-sm text-white/50 transition-colors hover:text-white"
          >
            Heroes →
          </Link>
        </p>
      </section>
    </WikiShell>
  );
}
