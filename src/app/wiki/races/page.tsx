import Image from "next/image";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import { ArtSlot } from "@/components/wiki/ArtSlot";
import { WikiShell } from "@/components/wiki/WikiShell";
import { races, type Race } from "@/content/wiki/races";

const statusLabel: Record<Race["status"], string> = {
  deep: "Deep",
  stub: "Stub",
  open: "Roster open",
};

export const metadata = {
  title: "Races",
  alternates: { canonical: "/wiki/races" },
};

export default function RacesIndexPage() {
  return (
    <WikiShell title="Races" eyebrow="WIKI">
      <p className="font-reading mb-10 max-w-2xl text-sm leading-relaxed text-white/65">
        Six base races. Further race ideas exist in the design notes and are
        not canon, so they are not listed here. The Zepharite homeland
        aesthetic and fourteen-unit roster are locked as of 27 December 2026.
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {races.map((race) => (
          <Link
            key={race.slug}
            href={`/wiki/races/${race.slug}`}
            className="group block"
          >
            <GlassPanel className="overflow-hidden transition-[border-color] group-hover:border-[rgba(30,182,212,0.55)]">
              <div className="relative aspect-[16/9] w-full bg-plate">
                {race.splash ? (
                  <Image
                    src={race.splash}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                ) : race.portrait ? (
                  <Image
                    src={race.portrait}
                    alt=""
                    fill
                    className="object-contain object-bottom"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                ) : (
                  <ArtSlot compact label={`${race.name} splash`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <WikiBadge>{statusLabel[race.status]}</WikiBadge>
                  <h2 className="mt-2 text-xl md:text-2xl">{race.name}</h2>
                </div>
              </div>
              <p className="font-reading p-4 text-sm text-white/65">
                {race.tagline}
              </p>
            </GlassPanel>
          </Link>
        ))}
      </div>
    </WikiShell>
  );
}
