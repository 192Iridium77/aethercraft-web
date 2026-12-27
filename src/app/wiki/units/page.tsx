import Image from "next/image";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import { ArtSlot } from "@/components/wiki/ArtSlot";
import { WikiShell } from "@/components/wiki/WikiShell";
import { ladderNotes, unitLadder, unwrittenRosters } from "@/content/wiki/rosters";
import { races } from "@/content/wiki/races";
import { getUnitsForRace } from "@/content/wiki/units";

export const metadata = {
  title: "Units",
  alternates: { canonical: "/wiki/units" },
};

export default function UnitsIndexPage() {
  return (
    <WikiShell title="Units" eyebrow="WIKI">
      <p className="font-reading mb-8 text-white/65">
        Covenant models already on disk stay as they are. Astrals, the
        Cepharion, and the Luminarchs fill the shared ladder below. Ascendant
        and Zephyr names are not written yet. The Zepharite unit palette is
        locked as Ochre Star-Sanctuary; the fourteen slots are still in
        concept design.
      </p>

      <section className="mb-14">
        <h2 className="mb-4 text-2xl md:text-3xl">Shared ladder</h2>
        <ol className="mb-4 flex flex-col gap-2">
          {unitLadder.map((slot) => (
            <li key={slot.order}>
              <GlassPanel
                diamonds={false}
                className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[auto_1fr]"
              >
                <p className="font-reading text-[10px] tracking-[0.14em] text-aether uppercase sm:w-8">
                  {slot.order}
                </p>
                <div>
                  <p className="text-sm">{slot.slot}</p>
                  <p className="font-reading text-xs text-white/45">{slot.building}</p>
                </div>
              </GlassPanel>
            </li>
          ))}
        </ol>
        <div className="font-reading space-y-3 text-sm leading-relaxed text-white/60">
          {ladderNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </section>

      {races.map((race) => {
        const list = getUnitsForRace(race.slug);
        return (
          <section key={race.slug} className="mb-14">
            <h2 className="mb-4 text-2xl md:text-3xl">
              <Link
                href={`/wiki/races/${race.slug}`}
                className="transition-colors hover:text-aether"
              >
                {race.name}
              </Link>
            </h2>
            {list.length === 0 ? (
              <GlassPanel dashed className="p-5">
                <p className="mb-2">
                  <WikiBadge>Roster still to be written</WikiBadge>
                </p>
                <p className="font-reading mt-3 text-sm leading-relaxed text-white/70">
                  {unwrittenRosters.find((row) => row.slug === race.slug)?.note}
                </p>
              </GlassPanel>
            ) : (
              <ul className="flex flex-col gap-4">
                {list.map((u) => (
                  <li key={u.slug}>
                    <Link href={`/wiki/units/${u.slug}`} className="block">
                      <GlassPanel className="flex gap-4 p-3 transition-[border-color] hover:border-[rgba(30,182,212,0.55)] md:p-4">
                        <div className="relative aspect-[16/10] w-36 shrink-0 overflow-hidden bg-plate md:w-52">
                          {u.gallery?.[0] ? (
                            <Image
                              src={u.gallery[0].src}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="208px"
                            />
                          ) : (
                            <ArtSlot compact label={u.name} />
                          )}
                        </div>
                        <div className="min-w-0 py-1">
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <h3 className="text-xl md:text-2xl">{u.name}</h3>
                            <WikiBadge>{u.status}</WikiBadge>
                          </div>
                          <p className="text-xs text-white/40">
                            {u.ladder ? `${u.ladder}. ` : ""}
                            {u.slot}
                            {u.alignment ? ` · ${u.alignment}` : ""}
                            {u.aetherCost != null ? ` · ${u.aetherCost} aether` : ""}
                          </p>
                          <p className="font-reading mt-2 text-sm text-white/70">
                            {u.tagline}
                          </p>
                        </div>
                      </GlassPanel>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </WikiShell>
  );
}
