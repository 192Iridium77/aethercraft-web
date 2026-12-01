import {
  HudLayoutRef,
  HudRefGallery,
} from "@/components/wiki/HudPrototype";
import { HudPrototypeLive } from "@/components/wiki/HudPrototypeLive";
import { HudConceptCard } from "@/components/wiki/HudMockup";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  buildInterfaceConcepts,
  titleInterfaceConcepts,
} from "@/content/wiki/hud";

export const metadata = { title: "Interface" };

export default function InterfacePage() {
  return (
    <WikiShell title="Interface" eyebrow="WIKI">
      <Prose>
        <p>
          Opening title through the match screen. Split crystal materials —
          cyan aether, violet special only, silver chrome, void plate.
        </p>
      </Prose>

      <section className="mt-10">
        <h2 className="mb-2 text-2xl md:text-3xl">Title screen</h2>
        <p className="font-reading mb-6 max-w-2xl text-sm text-white/60">
          Build index 0. Locked: sigil-rail C1 scenic plate with the website
          BigLogo and button.webp Campaign / Quit. Source plate and parked
          forks stay below for contrast.
        </p>
        <div className="flex flex-col gap-6">
          {titleInterfaceConcepts.map((concept) => (
            <HudConceptCard key={concept.id} concept={concept} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-4 text-2xl md:text-3xl">Assembled view</h2>
        <HudPrototypeLive />
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">Build interface</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Locked: command tray (MAT-171) and cyan placement hologram (MAT-172).
          Source plate and the two parked forks stay below for contrast.
        </p>
        <div className="flex flex-col gap-6">
          {buildInterfaceConcepts.map((concept) => (
            <HudConceptCard key={concept.id} concept={concept} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-3xl">Layout reference</h2>
        <HudLayoutRef />
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">Source crops</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Aesthetic references for the chrome.
        </p>
        <HudRefGallery />
      </section>
    </WikiShell>
  );
}
