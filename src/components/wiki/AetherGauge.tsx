"use client";

import type { CSSProperties, ReactElement } from "react";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  chrome: "#d0d4de",
  sapphire: "#2a3a5c",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

export type GaugeApproach = "orbital" | "svg-liquid" | "hybrid-plasma";

type GaugeProps = {
  value?: number;
  label?: string;
  /** 0–1 fill around the ring */
  fill?: number;
  size?: number;
  className?: string;
};

function GaugeReadout({
  value,
  label,
  size,
}: {
  value: number;
  label: string;
  size: number;
}) {
  const numSize = size >= 120 ? "text-2xl" : size >= 96 ? "text-xl" : "text-lg";
  return (
    <div className="relative z-20 text-center">
      <p
        className={`font-sans font-semibold leading-none ${numSize}`}
        style={{ color: p.aetherBright, textShadow: `0 0 14px ${p.aether}` }}
      >
        {value}
      </p>
      <p
        className="mt-1 text-[7px] tracking-[0.16em] uppercase md:text-[8px]"
        style={{ color: p.muted }}
      >
        {label}
      </p>
    </div>
  );
}

/** Approach A — stacked CSS rings + rotating conic energy + cardinal ticks. */
export function GaugeOrbital({
  value = 842,
  label = "Aether",
  fill = 0.72,
  size = 112,
  className = "",
}: GaugeProps) {
  const fillDeg = Math.round(fill * 360);
  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${label} ${value}`}
    >
      {/* Violet outer bloom */}
      <div
        className="pointer-events-none absolute -inset-[12%] rounded-full opacity-70"
        style={{
          background: `radial-gradient(circle, ${p.violet}33 0%, transparent 68%)`,
          filter: "blur(6px)",
        }}
      />

      {/* Faint outer reticle */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${p.chrome}28`,
          boxShadow: `inset 0 0 12px ${p.aether}18`,
        }}
      />

      {/* Cardinal ticks */}
      {[0, 90, 180, 270].map((deg) => (
        <span
          key={deg}
          className="absolute left-1/2 top-0 h-[10%] w-[1.5px] -translate-x-1/2 origin-[50%_500%]"
          style={{
            background: `linear-gradient(${p.aetherBright}, ${p.aether}00)`,
            transform: `translateX(-50%) rotate(${deg}deg)`,
            boxShadow: `0 0 6px ${p.aether}`,
          }}
        />
      ))}

      {/* Rotating energy swirl (masked ring) */}
      <div
        className="absolute inset-[8%] rounded-full hud-gauge-spin"
        style={{
          background: `conic-gradient(from 0deg, ${p.sapphire}, ${p.aether}, ${p.aetherBright}, ${p.aether}, ${p.sapphire}, ${p.violet}88, ${p.sapphire})`,
          WebkitMask:
            "radial-gradient(farthest-side, transparent calc(100% - 11px), #000 calc(100% - 10px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 11px), #000 calc(100% - 10px))",
          filter: `drop-shadow(0 0 8px ${p.aether})`,
        }}
      />

      {/* Fill arc (static value) */}
      <div
        className="absolute inset-[8%] rounded-full"
        style={{
          background: `conic-gradient(from -90deg, ${p.aetherBright} 0deg, ${p.aether} ${fillDeg}deg, transparent ${fillDeg}deg)`,
          WebkitMask:
            "radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px))",
          opacity: 0.85,
        }}
      />

      {/* Dark core */}
      <div
        className="absolute inset-[22%] flex items-center justify-center rounded-full"
        style={{
          background:
            "radial-gradient(circle at 45% 40%, #1a2430 0%, #080a10 70%)",
          border: `1px solid ${p.aether}40`,
          boxShadow: `inset 0 0 18px ${p.aether}22, 0 0 16px rgba(0,0,0,0.6)`,
        }}
      >
        <GaugeReadout value={value} label={label} size={size} />
      </div>

      {/* Specular glints */}
      <span
        className="pointer-events-none absolute top-[18%] left-[14%] h-1.5 w-1.5 rounded-full hud-gauge-twinkle"
        style={{ background: p.aetherBright, boxShadow: `0 0 10px ${p.aetherBright}` }}
      />
      <span
        className="pointer-events-none absolute right-[16%] bottom-[28%] h-1 w-1 rounded-full hud-gauge-twinkle"
        style={{
          background: p.aetherBright,
          boxShadow: `0 0 8px ${p.aetherBright}`,
          animationDelay: "1.1s",
        }}
      />
    </div>
  );
}

/** Approach B — SVG strokes with dash animation + glow filter. */
export function GaugeSvgLiquid({
  value = 842,
  label = "Aether",
  fill = 0.72,
  size = 112,
  className = "",
}: GaugeProps) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const filled = c * fill;
  const gap = c - filled;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${label} ${value}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <filter id="gauge-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="gauge-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.sapphire} />
            <stop offset="45%" stopColor={p.aether} />
            <stop offset="100%" stopColor={p.aetherBright} />
          </linearGradient>
          <radialGradient id="gauge-core" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1a2430" />
            <stop offset="100%" stopColor="#080a10" />
          </radialGradient>
        </defs>

        {/* Violet soft halo */}
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke={p.violet}
          strokeWidth="6"
          opacity="0.18"
          filter="url(#gauge-glow)"
        />

        {/* Track */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.sapphire}
          strokeWidth="5"
          opacity="0.45"
        />

        {/* Swirl dash (animated) */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="url(#gauge-stroke)"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="10 14 6 18"
          className="hud-gauge-dash origin-center"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          filter="url(#gauge-glow)"
          opacity="0.55"
        />

        {/* Value fill */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aetherBright}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`}
          transform="rotate(-90 50 50)"
          filter="url(#gauge-glow)"
          opacity="0.95"
        />

        {/* Tick marks — rounded coords keep SSR/client markup identical */}
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
          const major = i % 6 === 0;
          const r0 = major ? 46.5 : 47.2;
          const r1 = 48.8;
          const r = (n: number) => Math.round(n * 1000) / 1000;
          return (
            <line
              key={i}
              x1={r(50 + Math.cos(a) * r0)}
              y1={r(50 + Math.sin(a) * r0)}
              x2={r(50 + Math.cos(a) * r1)}
              y2={r(50 + Math.sin(a) * r1)}
              stroke={major ? p.aetherBright : p.chrome}
              strokeWidth={major ? 1.2 : 0.6}
              opacity={major ? 0.9 : 0.35}
            />
          );
        })}

        <circle cx="50" cy="50" r="32" fill="url(#gauge-core)" stroke={`${p.aether}66`} strokeWidth="0.8" />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <GaugeReadout value={value} label={label} size={size} />
      </div>
    </div>
  );
}

/** Approach C — blurred plasma underlay + sharp chrome bezel + pulse. */
export function GaugeHybridPlasma({
  value = 842,
  label = "Aether",
  fill = 0.72,
  size = 112,
  className = "",
}: GaugeProps) {
  const fillDeg = Math.round(fill * 360);
  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${label} ${value}`}
    >
      {/* Plasma underlay (blurred, spinning) */}
      <div
        className="absolute inset-[-6%] rounded-full hud-gauge-spin-slow opacity-90"
        style={{
          background: `
            conic-gradient(from 40deg, transparent 0 20%, ${p.aether}88 35%, transparent 50%, ${p.violet}66 65%, transparent 80%, ${p.aetherBright}55 92%, transparent 100%),
            radial-gradient(circle, ${p.aether}22, transparent 70%)
          `,
          filter: "blur(5px)",
        }}
      />

      {/* Sharp energy band */}
      <div
        className="absolute inset-[10%] rounded-full hud-gauge-spin"
        style={{
          background: `conic-gradient(from 180deg, ${p.sapphire} 0%, ${p.aether} 25%, ${p.aetherBright} 40%, ${p.aether} 55%, ${p.violet} 75%, ${p.sapphire} 100%)`,
          WebkitMask:
            "radial-gradient(farthest-side, transparent calc(100% - 12px), #000 calc(100% - 11px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 12px), #000 calc(100% - 11px))",
        }}
      />

      {/* Fill chip at top */}
      <div
        className="absolute inset-[10%] rounded-full"
        style={{
          background: `conic-gradient(from -90deg, ${p.aetherBright}cc 0deg ${Math.max(4, fillDeg * 0.08)}deg, transparent ${Math.max(4, fillDeg * 0.08)}deg)`,
          WebkitMask:
            "radial-gradient(farthest-side, transparent calc(100% - 13px), #000 calc(100% - 9px))",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 13px), #000 calc(100% - 9px))",
          filter: `drop-shadow(0 0 6px ${p.aetherBright})`,
        }}
      />

      {/* Chrome bezel (static, sharp) */}
      <div
        className="absolute inset-[4%] rounded-full"
        style={{
          border: `1.5px solid ${p.chrome}55`,
          boxShadow: `
            inset 0 1px 0 ${p.chrome}33,
            inset 0 -1px 0 rgba(0,0,0,0.5),
            0 0 0 1px ${p.aether}22
          `,
          background: "transparent",
        }}
      />

      {/* Inner glass rim */}
      <div
        className="absolute inset-[18%] rounded-full hud-gauge-pulse"
        style={{
          border: `1px solid ${p.aether}50`,
          background:
            "radial-gradient(circle at 42% 36%, #1e2a38 0%, #07090e 72%)",
          boxShadow: `inset 0 0 22px ${p.aether}28, 0 0 18px ${p.aether}18`,
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <GaugeReadout value={value} label={label} size={size} />
      </div>

      {/* Corner diamond nodes */}
      {[45, 135, 225, 315].map((deg) => (
        <span
          key={deg}
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45"
          style={{
            background: p.aetherBright,
            boxShadow: `0 0 8px ${p.aether}`,
            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-${size * 0.46}px) rotate(45deg)`,
          }}
        />
      ))}
    </div>
  );
}

const approaches: {
  id: GaugeApproach;
  title: string;
  thesis: string;
  Component: (props: GaugeProps) => ReactElement;
}[] = [
  {
    id: "orbital",
    title: "Orbital layers",
    thesis:
      "Stacked CSS rings, masked conic swirl that rotates, fill arc, cardinal ticks, twinkle points.",
    Component: GaugeOrbital,
  },
  {
    id: "svg-liquid",
    title: "SVG liquid stroke",
    thesis:
      "SVG circles with glow filter, animated dash swirl, stroke-dasharray fill, engraved tick marks.",
    Component: GaugeSvgLiquid,
  },
  {
    id: "hybrid-plasma",
    title: "Hybrid plasma",
    thesis:
      "Blurred spinning plasma under a sharp chrome bezel, pulse on the glass core, diamond nodes.",
    Component: GaugeHybridPlasma,
  },
];

/** Side-by-side picker for the three gauge techniques. */
export function AetherGaugeApproaches({
  onPick,
  active,
}: {
  onPick?: (id: GaugeApproach) => void;
  active?: GaugeApproach;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {approaches.map(({ id, title, thesis, Component }) => {
        const selected = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onPick?.(id)}
            className="flex flex-col items-center gap-4 border p-5 text-left transition-colors"
            style={{
              borderColor: selected ? p.aether : "rgba(255,255,255,0.1)",
              background: selected ? "rgba(30,182,212,0.08)" : "rgba(0,0,0,0.3)",
            }}
          >
            <Component size={128} />
            <div className="w-full">
              <h3 className="font-sans text-base" style={{ color: p.copy }}>
                {title}
              </h3>
              <p className="font-reading mt-1 text-xs leading-relaxed" style={{ color: p.muted }}>
                {thesis}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function AetherGauge({
  approach = "orbital",
  ...props
}: GaugeProps & { approach?: GaugeApproach }) {
  if (approach === "svg-liquid") return <GaugeSvgLiquid {...props} />;
  if (approach === "hybrid-plasma") return <GaugeHybridPlasma {...props} />;
  return <GaugeOrbital {...props} />;
}
