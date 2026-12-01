"use client";

import Image from "next/image";
import { AetherDensity } from "@/components/wiki/AetherDensity";
import { CrystalHpBar, crystal } from "@/components/wiki/CrystalHpBar";

const p = {
  aether: crystal.aether,
  aetherBright: crystal.aetherBright,
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

type Props = {
  className?: string;
};

function HeartIcon() {
  return (
    <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" aria-hidden>
      <path
        d="M7 12S2.2 8.6 2.2 5.2A2.6 2.6 0 017 3a2.6 2.6 0 014.8 2.2C11.8 8.6 7 12 7 12z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path d="M7 5.2 L8.4 6.6 L7 8 L5.6 6.6 Z" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" aria-hidden>
      <path
        d="M7 1.8 L11.2 3.6 V7.2 C11.2 10 9.4 11.8 7 12.4 C4.6 11.8 2.8 10 2.8 7.2 V3.6 Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path d="M5.2 5.2v4M7 4.6v4.8M8.8 5.2v4" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

function VitalRow({
  value,
  max,
  color,
  icon,
  label,
}: {
  value: number;
  max: number;
  color: string;
  icon: "hp" | "mp";
  label: string;
}) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-2">
      <span className="shrink-0" style={{ color }} aria-hidden>
        {icon === "hp" ? <HeartIcon /> : <ShieldIcon />}
      </span>
      <div className="min-w-0 flex-1">
        <div
          className="mb-0.5 flex justify-between text-[9px] tracking-wide"
          style={{ color: p.muted }}
        >
          <span className="sr-only">{label}</span>
          <span style={{ color: p.copy }}>
            {value} / {max}
          </span>
        </div>
        <CrystalHpBar
          hp={pct / 100}
          side={icon === "hp" ? "ally" : "energy"}
          size="vital"
        />
      </div>
    </div>
  );
}

/** Locked: filament Aerith portrait. Density spans full selection width. */
export function SelectionPortrait({ className = "" }: Props) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <div className="flex min-w-0 items-end gap-3">
        <div className="relative h-[96px] w-[96px] shrink-0 md:h-[112px] md:w-[112px]">
          <div
            className="pointer-events-none absolute inset-[-14%] rounded-full"
            style={{
              background: `radial-gradient(circle, ${p.aether}38 0%, transparent 65%)`,
              filter: "blur(10px)",
            }}
          />
          <Image
            src="/wiki/hud/aerith-portrait-filament.png"
            alt="Aerith"
            fill
            className="object-contain object-bottom drop-shadow-[0_0_14px_rgba(30,182,212,0.6)]"
            sizes="112px"
            unoptimized
            priority
          />
        </div>
        <div className="min-w-0 flex-1 pb-0.5">
          <p
            className="font-sans text-sm tracking-[0.28em]"
            style={{ color: p.copy, textShadow: `0 0 10px ${p.aether}44` }}
          >
            AERITH
          </p>
          <p className="mb-2 text-[10px]" style={{ color: `${p.aether}cc` }}>
            Consciousness Weaver
          </p>
          <div className="space-y-1.5">
            <VitalRow label="Health" value={120} max={120} color={p.aetherBright} icon="hp" />
            <VitalRow label="Energy" value={80} max={100} color={p.aether} icon="mp" />
          </div>
        </div>
      </div>
      <AetherDensity value={68} />
    </div>
  );
}
