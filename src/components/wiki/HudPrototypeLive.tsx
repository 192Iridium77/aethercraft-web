"use client";

import { useState } from "react";
import Image from "next/image";
import { AetherDensity } from "@/components/wiki/AetherDensity";
import {
  HudPrototype,
  defaultPlayfieldId,
  playfieldOptions,
} from "@/components/wiki/HudPrototype";

export function HudPrototypeLive() {
  const [playfieldId, setPlayfieldId] = useState(defaultPlayfieldId);
  const playfield =
    playfieldOptions.find((o) => o.id === playfieldId) ?? playfieldOptions[0];

  return (
    <div className="flex flex-col gap-10">
      <HudPrototype playfieldSrc={playfield.src} />

      <div>
        <h2 className="mb-2 text-2xl md:text-3xl">Playfield background</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Floating-island generates matched to the layout reference (mist sea,
          void sky, cyan aether). Empty of units and buildings for HUD
          compositing.
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {playfieldOptions.map((opt) => {
            const active = opt.id === playfieldId;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPlayfieldId(opt.id)}
                className={`overflow-hidden border text-left transition ${
                  active
                    ? "border-accent ring-1 ring-accent/50"
                    : "border-white/15 hover:border-white/35"
                }`}
              >
                <div className="relative aspect-video bg-black">
                  <Image
                    src={opt.src}
                    alt={opt.label}
                    fill
                    className="object-cover"
                    sizes="200px"
                    unoptimized
                  />
                </div>
                <div className="border-t border-white/10 bg-black/50 px-2.5 py-2">
                  <div className="text-sm">{opt.label}</div>
                  <div className="font-reading mt-0.5 text-[11px] text-white/50">
                    {opt.note}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-2xl md:text-3xl">Aether density</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Braided continuous filaments, center bloom, axis line — closer to the
          crop. Still tuning.
        </p>
        <div className="flex justify-center border border-white/10 bg-black/40 p-8">
          <div className="w-full max-w-xl overflow-visible px-8">
            <AetherDensity value={68} />
          </div>
        </div>
      </div>
    </div>
  );
}
