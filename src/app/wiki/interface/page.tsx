import { CursorAttempts } from "@/components/wiki/CursorAttempts";
import {
  HudLayoutRef,
  HudRefGallery,
} from "@/components/wiki/HudPrototype";
import { HudPrototypeLive } from "@/components/wiki/HudPrototypeLive";
import { HudConceptCard } from "@/components/wiki/HudMockup";
import { LeonardoGalleries } from "@/components/wiki/LeonardoGalleries";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import {
  buildInterfaceConcepts,
  menuInterfaceConcepts,
  titleInterfaceConcepts,
} from "@/content/wiki/hud";
import { studioLeonardoSections } from "@/content/wiki/leonardo";

export const metadata = {
  title: "Interface",
  alternates: { canonical: "/wiki/interface" },
};

export default function InterfacePage() {
  return (
    <WikiShell title="Interface" eyebrow="WIKI">
      <Prose>
        <p>
          Opening title through the match screen. Split crystal materials —
          cyan aether, violet special only, silver chrome, void plate.
        </p>
        <p>
          Character Creation and Campaigns List share that chrome: translucent
          dark slate glass, silver hairline borders, cyan and violet crystal
          diamonds, serif titles, and glowing cyan pill buttons.
        </p>
      </Prose>

      <section className="mt-10">
        <h2 className="mb-2 text-2xl md:text-3xl">Menu screens</h2>
        <p className="font-reading mb-6 max-w-2xl text-sm text-white/60">
          Locked: Character Creation Option A, with a centered 3D hero dais and
          split slate-glass panels. Locked: Campaigns List, with four campaign
          cards and a right-hand detail panel.
        </p>
        <div className="flex flex-col gap-6">
          {menuInterfaceConcepts.map((concept) => (
            <HudConceptCard key={concept.id} concept={concept} />
          ))}
        </div>
      </section>

      <section className="mt-16">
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

      <section className="mt-14" id="cursors">
        <h2 className="mb-2 text-2xl md:text-3xl">Cursors (MAT-173)</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Locked: Attempt A, Silver & Cyan Aether Shard (MAT-173), on
          2026-12-01. Matt: best readability and alignment with the locked
          chrome/cyan HUD. Attempts B and C stay below as archived, rejected
          candidates. Each file is a 256×256 transparent PNG, and the pointer
          hotspot is the tip. Full frames sit on the void plate. The strips
          under them are the same files at 32px and 48px, on void and on grass
          into lava. Hover or focus a small cursor to open the full frame.
        </p>
        <CursorAttempts />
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

      <section className="mt-16">
        <h2 className="mb-4 text-2xl md:text-3xl">
          Studio art — Leonardo collection
        </h2>
        <p className="font-reading mb-10 max-w-2xl text-sm text-white/60">
          Logos, wordmarks, UI buttons, dividers, cursor studies, and
          title-screen concepts from the AetherCraft collection. These are
          parked studies. The locked title, chrome, and MAT-173 cursor stay
          above.
        </p>
        <LeonardoGalleries sections={studioLeonardoSections} />
      </section>
    </WikiShell>
  );
}
