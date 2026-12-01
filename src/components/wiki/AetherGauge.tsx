"use client";

import { useId, type CSSProperties } from "react";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  chrome: "#d0d4de",
  sapphire: "#2a3a5c",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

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

/** Locked aether stockpile — original SVG liquid stroke. */
export function AetherGauge({
  value = 842,
  label = "Aether",
  fill = 0.72,
  size = 112,
  className = "",
}: GaugeProps) {
  const uid = useId().replace(/:/g, "");
  const r = 42;
  const c = 2 * Math.PI * r;
  const filled = c * fill;
  const gap = c - filled;
  const round = (n: number) => Math.round(n * 1000) / 1000;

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
          <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`${uid}-stroke`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.sapphire} />
            <stop offset="45%" stopColor={p.aether} />
            <stop offset="100%" stopColor={p.aetherBright} />
          </linearGradient>
          <radialGradient id={`${uid}-core`} cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1a2430" />
            <stop offset="100%" stopColor="#080a10" />
          </radialGradient>
        </defs>

        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke={p.violet}
          strokeWidth="6"
          opacity="0.18"
          filter={`url(#${uid}-glow)`}
        />

        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.sapphire}
          strokeWidth="5"
          opacity="0.45"
        />

        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${uid}-stroke)`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="10 14 6 18"
          className="hud-gauge-dash origin-center"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          filter={`url(#${uid}-glow)`}
          opacity="0.55"
        />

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
          filter={`url(#${uid}-glow)`}
          opacity="0.95"
        />

        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
          const major = i % 6 === 0;
          const r0 = major ? 46.5 : 47.2;
          const r1 = 48.8;
          return (
            <line
              key={i}
              x1={round(50 + Math.cos(a) * r0)}
              y1={round(50 + Math.sin(a) * r0)}
              x2={round(50 + Math.cos(a) * r1)}
              y2={round(50 + Math.sin(a) * r1)}
              stroke={major ? p.aetherBright : p.chrome}
              strokeWidth={major ? 1.2 : 0.6}
              opacity={major ? 0.9 : 0.35}
            />
          );
        })}

        <circle
          cx="50"
          cy="50"
          r="32"
          fill={`url(#${uid}-core)`}
          stroke={`${p.aether}66`}
          strokeWidth="0.8"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <GaugeReadout value={value} label={label} size={size} />
      </div>
    </div>
  );
}
