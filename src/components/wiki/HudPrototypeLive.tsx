"use client";

import { useState } from "react";
import {
  AetherGaugeApproaches,
  type GaugeApproach,
} from "@/components/wiki/AetherGauge";
import { HudPrototype } from "@/components/wiki/HudPrototype";

export function HudPrototypeLive() {
  const [gauge, setGauge] = useState<GaugeApproach>("liquid-nebula");

  return (
    <div className="flex flex-col gap-10">
      <HudPrototype gaugeApproach={gauge} />

      <div>
        <h2 className="mb-2 text-2xl md:text-3xl">
          Aether gauge · SVG liquid experiments
        </h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          SVG liquid is locked. Three pushes toward the generated crop — thick
          nebula tube, volumetric flares, segmented plasma. Click to preview in
          the HUD.
        </p>
        <AetherGaugeApproaches active={gauge} onPick={setGauge} />
      </div>
    </div>
  );
}
