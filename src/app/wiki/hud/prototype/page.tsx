import {
  HudLayoutRef,
  HudPrototype,
  HudRefGallery,
} from "@/components/wiki/HudPrototype";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";

export const metadata = { title: "HUD prototype" };

export default function HudPrototypePage() {
  return (
    <WikiShell title="HUD prototype" eyebrow="INTERFACE">
      <Prose>
        <p>
          Live HTML/CSS prototype in the consciousness layout. Crops below are
          reference only — the assembled view is real markup.
        </p>
      </Prose>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl md:text-3xl">Assembled view</h2>
        <HudPrototype />
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-2xl md:text-3xl">Layout reference</h2>
        <HudLayoutRef />
      </section>

      <section className="mt-14">
        <h2 className="mb-2 text-2xl md:text-3xl">Source crops</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Aesthetic references that informed the HTML build.
        </p>
        <HudRefGallery />
      </section>
    </WikiShell>
  );
}
