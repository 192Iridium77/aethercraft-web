import Image from "next/image";
import Link from "next/link";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import { campaignMaps } from "@/content/wiki/maps";

export const metadata = { title: "Maps" };

export default function MapsPage() {
  return (
    <WikiShell title="Maps" eyebrow="WIKI">
      <Prose>
        <p>
          Hand-drawn campaign maps. Parchment, ink, and a country an army can
          cross. The Covenant opens into its lands.
        </p>
      </Prose>

      <div className="mt-10 flex flex-col gap-14">
        {campaignMaps.map((map) => {
          const figure = (
            <figure>
              <div className="relative aspect-square w-full overflow-hidden border border-white/10 bg-[#cbb892]">
                <Image
                  src={map.src}
                  alt={`${map.title} campaign map`}
                  fill
                  className="object-contain"
                  sizes="(min-width: 768px) 56rem, 100vw"
                />
              </div>
              <figcaption className="mt-3">
                <h2 className="text-xl md:text-2xl">{map.title}</h2>
                <p className="font-reading mt-1 text-sm text-white/60">
                  {map.caption}
                </p>
                {map.href ? (
                  <p className="mt-2 text-sm text-accent">Open the lands</p>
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
    </WikiShell>
  );
}
