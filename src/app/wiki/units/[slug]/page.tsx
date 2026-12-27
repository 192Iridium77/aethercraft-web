import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtGallery } from "@/components/wiki/ArtGallery";
import { ArtSlot } from "@/components/wiki/ArtSlot";
import { Prose } from "@/components/wiki/Prose";
import { StatBlock } from "@/components/wiki/StatBlock";
import { WikiShell } from "@/components/wiki/WikiShell";
import { getRace } from "@/content/wiki/races";
import { getAllUnitSlugs, getUnit } from "@/content/wiki/units";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllUnitSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const unit = getUnit(slug);
  return {
    title: unit?.name ?? "Unit",
    alternates: { canonical: `/wiki/units/${slug}` },
  };
}

export default async function UnitPage({ params }: Props) {
  const { slug } = await params;
  const unit = getUnit(slug);
  if (!unit) notFound();
  const race = getRace(unit.race);

  return (
    <WikiShell title={unit.name} eyebrow="UNIT">
      <p className="mb-2 text-sm text-white/50">
        <Link
          href={`/wiki/races/${unit.race}`}
          className="text-aether hover:text-white"
        >
          {race?.name ?? unit.race}
        </Link>
        <span className="px-2 text-white/30">·</span>
        {unit.slot}
        {unit.alignment ? (
          <>
            <span className="px-2 text-white/30">·</span>
            {unit.alignment}
          </>
        ) : null}
      </p>
      <p className="mb-10 max-w-2xl text-sm text-white/75 md:text-base">
        {unit.tagline}
      </p>

      {(unit.gallery?.length || unit.artSlots?.length) && (
        <section className="mb-12">
          <h2 className="mb-4 text-2xl md:text-3xl">Art & stills</h2>
          {unit.gallery && unit.gallery.length > 0 ? (
            <ArtGallery
              items={unit.gallery}
              columns={unit.gallery.length > 1 ? 3 : 2}
            />
          ) : null}
          {unit.artSlots && unit.artSlots.length > 0 ? (
            <div
              className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${
                unit.gallery?.length ? "mt-4" : ""
              }`}
            >
              {unit.artSlots.map((slot) => (
                <ArtSlot key={slot.label} label={slot.label} note={slot.note} />
              ))}
            </div>
          ) : null}
        </section>
      )}

      {unit.stats && (
        <section className="mb-12">
          <h2 className="mb-4 text-2xl md:text-3xl">Stats</h2>
          <StatBlock stats={unit.stats} />
        </section>
      )}

      <section className="mb-12">
        <h2 className="mb-4 text-2xl md:text-3xl">How it works</h2>
        <Prose>
          {unit.howItWorks.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
      </section>

      {unit.animationNotes && unit.animationNotes.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 text-2xl md:text-3xl">Animations</h2>
          <Prose>
            {unit.animationNotes.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Prose>
          <p className="mt-4">
            <Link
              href="/wiki/demos/animations"
              className="text-sm text-aether hover:text-white"
            >
              Animation demos →
            </Link>
          </p>
        </section>
      )}
    </WikiShell>
  );
}
