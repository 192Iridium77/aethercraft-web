import Image from "next/image";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  buildingVariantsNote,
  buildings,
  buildingsIntro,
  coreProgression,
} from "@/content/wiki/buildings";

export const metadata = { title: "Buildings" };

export default function BuildingsPage() {
  return (
    <WikiShell title="Buildings" eyebrow="WIKI">
      <Prose>
        {buildingsIntro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Prose>

      <section id="ladder" className="mt-14 scroll-mt-8">
        <h2 className="mb-6 text-2xl md:text-4xl">Shared ladder</h2>
        <ol className="flex flex-col gap-3">
          {coreProgression.map((slot) => (
            <li
              key={slot.slot}
              className="border border-white/10 bg-black/20 p-4"
            >
              <p className="text-[10px] tracking-wide text-accent uppercase">
                {slot.order}. {slot.slot}
              </p>
              <p className="font-reading mt-2 text-sm leading-relaxed text-white/75">
                {slot.trains}
              </p>
              <p className="font-reading mt-1 text-sm leading-relaxed text-white/50">
                {slot.upgrades}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section id="covenant" className="mt-16 scroll-mt-8">
        <h2 className="mb-4 text-2xl md:text-4xl">Covenant filling</h2>
        <Prose>
          <p>{buildingVariantsNote}</p>
        </Prose>
      </section>

      <div className="mt-10 flex flex-col gap-16">
        {buildings.map((b) => (
          <article key={b.slug} id={b.slug} className="scroll-mt-8">
            <p className="mb-1 text-[10px] tracking-wide text-accent uppercase">
              {b.order}. {b.slot}
            </p>
            <h2 className="mb-4 text-2xl md:text-4xl">{b.name}</h2>
            <div className="mb-4 grid grid-cols-1 gap-3 font-reading text-sm text-white/70 md:grid-cols-3">
              <p>
                <span className="text-white/40">Neutral. </span>
                {b.neutralNote}
              </p>
              <p>
                <span className="text-white/40">Angelic. </span>
                {b.angelicNote}
              </p>
              <p>
                <span className="text-white/40">Demonic. </span>
                {b.demonicNote}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <figure>
                <div className="relative aspect-square w-full overflow-hidden bg-black/40">
                  <Image
                    src={b.legionImage}
                    alt={`${b.name} Legion concept`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-white/40">
                  Legion (neutral)
                </figcaption>
              </figure>
              <figure>
                <div className="relative aspect-square w-full overflow-hidden bg-black/40">
                  <Image
                    src={b.demonicImage}
                    alt={`${b.name} Demonic concept`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 40vw, 100vw"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-white/40">
                  Demonic concept
                </figcaption>
              </figure>
            </div>
          </article>
        ))}
      </div>
    </WikiShell>
  );
}
