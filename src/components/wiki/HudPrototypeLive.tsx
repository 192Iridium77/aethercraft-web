"use client";

import { useState } from "react";
import {
  AetherGaugeApproaches,
  type GaugeApproach,
} from "@/components/wiki/AetherGauge";
import { HudPrototype } from "@/components/wiki/HudPrototype";

export function HudPrototypeLive() {
  const [gauge, setGauge] = useState<GaugeApproach>("orbital");

  return (
    <div className="flex flex-col gap-10">
      <HudPrototype gaugeApproach={gauge} />

      <div>
        <h2 className="mb-2 text-2xl md:text-3xl">Aether gauge · three approaches</h2>
        <p className="font-reading mb-6 text-sm text-white/60">
          Click one to drop it into the assembled HUD above. All HTML/CSS — layered
          rings, SVG liquid stroke, or hybrid plasma bloom.
        </p>
        <AetherGaugeApproaches active={gauge} onPick={setGauge} />
      </div>
    </div>
  );
}
