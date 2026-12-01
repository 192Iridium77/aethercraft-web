import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtGallery } from "@/components/wiki/ArtGallery";
import { ArtSlot } from "@/components/wiki/ArtSlot";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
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
  return { title: race?.name ?? "Race" };
}

export default async function RacePage({ params }: Props) {
  const { slug } = await params;
  const race = getRace(slug);
  if (!race) notFound();
  const units = getUnitsForRace(race.slug);
  const hasArt =
    Boolean(race.portrait) ||
    Boolean(race.gallery?.length) ||
    Boolean(race.artSlots?.length);

  return (
    <WikiShell title={race.name} eyebrow="RACE">
      <p className="mb-8 max-w-2xl text-sm text-white/70 md:text-base">
        {race.tagline}
      </p>
      <p className="mb-8 text-xs tracking-wide text-white/40">
        HERO LIST · {race.heroList}
        <span className="px-2">·</span>
        {statusLabel[race.status].toUpperCase()}
      </p>

      {race.splash ? (
        <div className="relative mb-12 aspect-[21/9] w-full overflow-hidden bg-black/40">
          <Image
            src={race.splash}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151e21] via-transparent to-transparent" />
        </div>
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

      {race.subraces && race.subraces.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 text-2xl md:text-4xl">Subraces</h2>
          <div className="grid grid-cols-1 gap-4">
            {race.subraces.map((s) => (
              <div
                key={s.name}
                className="border border-white/10 bg-black/20 p-5"
              >
                <h3 className="mb-2 text-lg">{s.name}</h3>
                <p className="font-reading text-sm leading-relaxed text-white/70">
                  {s.body}
                </p>
              </div>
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

      {race.heroOptions && race.heroOptions.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-2xl md:text-4xl">Seraphim hero options</h2>
          <p className="mb-6 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
            Six body studies for the Seraphim hero. Three male, three female.
            None of these is locked.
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
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/40">
                <Image
                  src={race.portrait}
                  alt={race.portraitCaption ?? `${race.name} portrait study`}
                  fill
                  className="object-contain"
                  sizes="320px"
                />
              </div>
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

      <section className="mt-14">
        <h2 className="mb-6 text-2xl md:text-4xl">Units</h2>
        {race.roster === "unwritten" ? (
          <div className="border border-dashed border-white/20 bg-[#0a1012] p-5">
            <p className="text-[10px] tracking-[0.18em] text-accent uppercase">
              Roster still to be written
            </p>
            <p className="font-reading mt-3 text-sm leading-relaxed text-white/70">
              The shared fourteen-slot ladder has no {race.name} names yet.
              Unit pages for this people are not listed, so nothing here can be
              mistaken for canon.
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {units.map((u) => (
              <li key={u.slug}>
                <Link
                  href={`/wiki/units/${u.slug}`}
                  className="text-accent transition-colors hover:text-white"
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
