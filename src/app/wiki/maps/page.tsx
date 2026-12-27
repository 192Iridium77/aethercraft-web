import Image from "next/image";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiButton } from "@/components/ui/WikiButton";
import { ArtSlot } from "@/components/wiki/ArtSlot";
import { HudConceptCard } from "@/components/wiki/HudMockup";
import { LeonardoGalleries } from "@/components/wiki/LeonardoGalleries";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import { campaignsListLocked } from "@/content/wiki/hud";
import { mapBiomeSections } from "@/content/wiki/leonardo";
import { campaignMaps } from "@/content/wiki/maps";
import { zephariteLock } from "@/content/wiki/zepharite";

export const metadata = {
  title: "Maps",
  alternates: { canonical: "/wiki/maps" },
};

export default function MapsPage() {
  return (
    <WikiShell title="Maps" eyebrow="WIKI">
      <Prose>
        <p>
          Hand-drawn campaign maps. Parchment, ink, and a country an army can
          cross. The Covenant opens into its lands.
        </p>
        <p>
          The Zepharite homeland lock of 27 December 2026 sits below the
          campaign maps. Ochre Star-Sanctuary is the primary aesthetic.
          Star-Song Billabong and Monsoon Sky-Escarpment are secondary regions
          or time-of-day states.
        </p>
      </Prose>

      <section className="mt-10">
        <h2 className="mb-2 text-2xl md:text-3xl">Campaigns List</h2>
        <Prose>
          <p>
            The Campaigns List screen is locked. Four campaign cards sit in a
            row. The selected card lights in cyan. A right-hand detail panel
            shows that campaign&apos;s hero, race, class, and level. Create
            Hero and Back are cyan pill buttons. The chrome matches Character
            Creation: slate glass, silver hairlines, and crystal diamonds.
          </p>
        </Prose>
        <div className="mt-6">
          <HudConceptCard concept={campaignsListLocked} />
        </div>
        <p className="mt-4">
          <WikiButton href="/wiki/interface" variant="ghost">
            Interface notes
          </WikiButton>
        </p>
      </section>

      <div className="mt-14 flex flex-col gap-14">
        {campaignMaps.map((map) => {
          const figure = (
            <figure>
              <GlassPanel className="relative aspect-square w-full overflow-hidden bg-[#cbb892]">
                <Image
                  src={map.src}
                  alt={`${map.title} campaign map`}
                  fill
                  className="object-contain"
                  sizes="(min-width: 768px) 56rem, 100vw"
                />
              </GlassPanel>
              <figcaption className="mt-3">
                <h2 className="text-xl md:text-2xl">{map.title}</h2>
                <p className="font-reading mt-1 text-sm text-white/60">
                  {map.caption}
                </p>
                {map.href ? (
                  <p className="mt-2 text-sm text-aether">Open the lands</p>
                ) : null}
              </figcaption>
            </figure>
          );
          return map.href ? (
            <Link
              key={map.src}
              href={map.href}
              className="block transition-colors hover:text-white"
            >
              {figure}
            </Link>
          ) : (
            <div key={map.src}>{figure}</div>
          );
        })}
      </div>

      <section className="mt-16">
        <h2 className="mb-4 text-2xl md:text-3xl">Zepharite homeland</h2>
        <Prose>
          <p>
            Locked by {zephariteLock.lockedBy} on {zephariteLock.lockedOn}.
            Primary homeland and unit palette: {zephariteLock.primaryName}.
            The two secondary plates mark distinct regions or time-of-day
            states on the Zepharite homeland map.
          </p>
        </Prose>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {zephariteLock.plates.map((plate) => (
            <div key={plate.name}>
              <ArtSlot
                label={plate.name}
                note={`${plate.role}. ${plate.body} Source: ${plate.source}. Not yet copied into public/.`}
              />
            </div>
          ))}
        </div>
        <p className="mt-6">
          <Link
            href="/wiki/races/zephyr"
            className="text-sm text-aether transition-colors hover:text-white"
          >
            Zepharite race page →
          </Link>
        </p>
      </section>

      <section className="mt-16">
        <h2 className="mb-4 text-2xl md:text-3xl">
          Biome studies — Leonardo collection
        </h2>
        <p className="font-reading mb-10 max-w-2xl text-sm text-white/60">
          Landscape and biome studies from the race collections. The same
          stills sit on the matching race pages.
        </p>
        <LeonardoGalleries sections={mapBiomeSections} />
      </section>
    </WikiShell>
  );
}
