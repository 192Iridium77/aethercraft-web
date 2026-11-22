import Image from "next/image";
import Link from "next/link";
import { HudConceptCard, HudMockup } from "@/components/wiki/HudMockup";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  hudBrief,
  hudConcepts,
  hudConceptsParked,
  hudExperiments,
  hudPalette,
  hudPaletteSwatches,
  hudRegions,
} from "@/content/wiki/hud";

export const metadata = { title: "HUD & chrome" };

export default function HudPage() {
  return (
    <WikiShell title={hudBrief.title} eyebrow={hudBrief.eyebrow}>
      <Prose>
        <p>{hudBrief.intro}</p>
        <p>{hudBrief.reference}</p>
        <p>{hudBrief.materials}</p>
      </Prose>

      <p className="mt-8">
        <Link
          href="/wiki/hud/prototype"
          className="inline-block border border-accent/50 bg-accent/10 px-4 py-2 text-sm text-accent transition-colors hover:border-accent hover:bg-accent/20"
        >
          Open collage prototype →
        </Link>
      </p>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl md:text-3xl">Brand source</h2>
        <div className="relative aspect-[16/7] w-full overflow-hidden border border-white/10 bg-black">
          <Image
            src={hudBrief.logoSrc}
            alt="AetherCraft BigLogo"
            fill
            className="object-contain p-6 md:p-10"
            sizes="(min-width: 768px) 60vw, 100vw"
            priority
          />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">
          Locked palette · {hudPalette.title}
        </h2>
        <p className="font-reading mb-6 max-w-3xl text-sm text-white/60">
          {hudPalette.theory} {hudPalette.why}
        </p>
        <ul className="mb-6 flex flex-wrap gap-3">
          {hudPaletteSwatches.map((s) => (
            <li key={s.name} className="flex items-center gap-2 text-xs">
              <span
                className="h-9 w-9 border border-white/15"
                style={{ background: s.color }}
              />
              <span className="text-white/70">
                {s.name}
                <br />
                <span className="text-white/40">{s.color}</span>
              </span>
            </li>
          ))}
        </ul>
        <ul className="font-reading space-y-1 text-sm text-white/60">
          {hudPaletteSwatches.map((s) => (
            <li key={`role-${s.name}`}>
              <span className="text-white">{s.name}</span> — {s.role}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">Leonardo concepts</h2>
        <p className="font-reading mb-8 text-sm text-white/60">
          Unique AetherCraft language — diamond crest, circular gauges, floating
          seals. Not a Protoss bar clone.
        </p>
        <div className="flex flex-col gap-10">
          {hudConcepts.map((c) => (
            <HudConceptCard key={c.id} concept={c} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">Parked · too SC2</h2>
        <p className="font-reading mb-8 text-sm text-white/60">
          Early passes that read as Protoss chrome. Kept for contrast only.
        </p>
        <div className="flex flex-col gap-10 opacity-70">
          {hudConceptsParked.map((c) => (
            <HudConceptCard key={c.id} concept={c} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-3xl">SC2 → AetherCraft</h2>
        <div className="overflow-x-auto border border-white/10">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-black/30 text-[10px] tracking-wide text-accent uppercase">
              <tr>
                <th className="px-3 py-2 font-normal">Region</th>
                <th className="px-3 py-2 font-normal">StarCraft 2</th>
                <th className="px-3 py-2 font-normal">AetherCraft now</th>
                <th className="px-3 py-2 font-normal">Note</th>
              </tr>
            </thead>
            <tbody className="font-reading text-white/70">
              {hudRegions.map((row) => (
                <tr key={row.id} className="border-t border-white/10">
                  <td className="px-3 py-3 font-sans text-white">{row.id}</td>
                  <td className="px-3 py-3">{row.sc2}</td>
                  <td className="px-3 py-3">{row.aethercraft}</td>
                  <td className="px-3 py-3 text-white/55">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">Layout prototypes</h2>
        <p className="font-reading mb-8 text-sm text-white/60">
          Same locked palette — current dock vs SC2 split bar.
        </p>
        <div className="flex flex-col gap-10">
          {hudExperiments.map((exp) => (
            <HudMockup key={exp.id} experiment={exp} />
          ))}
        </div>
      </section>
    </WikiShell>
  );
}
