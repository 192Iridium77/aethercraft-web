import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { LockedHeroGroup } from "@/content/wiki/lockedHeroes";

export function LockedHeroUnits({ group }: { group: LockedHeroGroup }) {
  return (
    <section className="mt-14">
      <h2 className="mb-4 text-2xl md:text-4xl">{group.title}</h2>
      <p className="mb-6 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
        {group.note}
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {group.plates.map((plate) => (
          <figure key={plate.src} className="flex flex-col gap-2">
            <GlassPanel
              diamonds={false}
              className="relative aspect-[9/16] w-full overflow-hidden bg-plate"
            >
              <Image
                src={plate.src}
                alt={plate.alt}
                fill
                className="object-contain"
                sizes="(min-width: 768px) 40vw, 100vw"
                loading="lazy"
              />
            </GlassPanel>
            <figcaption className="font-reading text-xs text-white/50">
              {plate.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
