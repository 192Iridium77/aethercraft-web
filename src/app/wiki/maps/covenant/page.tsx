import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  blackenedCracksGroups,
  blackenedCracksStudy,
  covenantSections,
} from "@/content/wiki/maps";

export const metadata = {
  title: "Covenant lands",
  alternates: { canonical: "/wiki/maps/covenant" },
};

export default function CovenantLandsPage() {
  return (
    <WikiShell title="Covenant lands" eyebrow="MAPS">
      <Prose>
        <p>
          The first campaign country. Holy ground in the west, a river with two
          crossings, and the demon quarter past the falls. Regions are written
          here, starting at the south-east shelf.
        </p>
      </Prose>

      <figure className="mt-10">
        <GlassPanel className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden bg-[#cbb892]">
          <Image
            src="/wiki/maps/covenant.jpg"
            alt="Covenant campaign map"
            fill
            className="object-contain"
            sizes="36rem"
          />
        </GlassPanel>
      </figure>

      <nav className="mt-12" aria-label="Contents">
        <h2 className="text-sm tracking-wide text-white/40 uppercase">
          Contents
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 font-reading text-lg">
          {covenantSections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-aether hover:text-white">
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="blackened-cracks" className="mt-16 scroll-mt-8">
        <p className="mb-2">
          <WikiBadge>1. South-east shelf</WikiBadge>
        </p>
        <h2 className="text-2xl md:text-4xl">Blackened Cracks</h2>
        <Prose>
          <p>{covenantSections[0].blurb}</p>
        </Prose>

        <figure className="mt-8">
          <GlassPanel className="relative aspect-video w-full overflow-hidden bg-black">
            <Image
              src={blackenedCracksStudy.src}
              alt={blackenedCracksStudy.title}
              fill
              className="object-contain"
              sizes="(min-width: 768px) 56rem, 100vw"
            />
          </GlassPanel>
          <figcaption className="mt-3">
            <h3 className="text-xl">{blackenedCracksStudy.title}</h3>
            <p className="font-reading mt-1 text-sm text-white/60">
              {blackenedCracksStudy.caption}
            </p>
          </figcaption>
        </figure>

        <h3 className="mt-14 text-xl md:text-2xl">Parts</h3>
        <div className="mt-8 flex flex-col gap-12">
          {blackenedCracksGroups.map((group) => (
            <div key={group.heading}>
              <h4 className="mb-4 text-sm tracking-wide text-white/40 uppercase">
                {group.heading}
              </h4>
              <div
                className={
                  group.crops.length > 2
                    ? "grid grid-cols-2 gap-4 md:grid-cols-4"
                    : "grid grid-cols-1 gap-4 sm:grid-cols-2"
                }
              >
                {group.crops.map((crop) => (
                  <figure key={crop.src}>
                    <GlassPanel diamonds={false} className="overflow-hidden bg-black">
                      <Image
                        src={crop.src}
                        alt={crop.title}
                        width={crop.width}
                        height={crop.height}
                        className="h-auto w-full"
                      />
                    </GlassPanel>
                    <figcaption className="mt-2">
                      <p className="text-sm">{crop.title}</p>
                      <p className="font-reading mt-1 text-xs text-white/50">
                        {crop.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </WikiShell>
  );
}
