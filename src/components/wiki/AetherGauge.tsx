"use client";

import { useId, type CSSProperties, type ReactElement } from "react";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  chrome: "#d0d4de",
  sapphire: "#2a3a5c",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

/** Locked family: SVG liquid. Three experiments toward the generated crop. */
export type GaugeApproach = "liquid-nebula" | "liquid-flare" | "liquid-segmented";

type GaugeProps = {
  value?: number;
  label?: string;
  fill?: number;
  size?: number;
  className?: string;
};

function round(n: number) {
  return Math.round(n * 1000) / 1000;
}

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
        style={{ color: "#f4fbff", textShadow: `0 0 16px ${p.aether}, 0 0 4px ${p.aetherBright}` }}
      >
        {value}
      </p>
      <p
        className="mt-1.5 text-[6.5px] tracking-[0.2em] uppercase md:text-[7.5px]"
        style={{ color: "rgba(200, 230, 240, 0.78)" }}
      >
        {label}
      </p>
    </div>
  );
}

function TickMarks({
  count = 36,
  r0Major = 46.2,
  r0Minor = 47,
  r1 = 48.6,
}: {
  count?: number;
  r0Major?: number;
  r0Minor?: number;
  r1?: number;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 - Math.PI / 2;
        const major = i % Math.round(count / 4) === 0;
        const mid = i % Math.max(1, Math.round(count / 12)) === 0;
        const r0 = major ? r0Major : mid ? r0Minor : r0Minor + 0.4;
        return (
          <line
            key={i}
            x1={round(50 + Math.cos(a) * r0)}
            y1={round(50 + Math.sin(a) * r0)}
            x2={round(50 + Math.cos(a) * r1)}
            y2={round(50 + Math.sin(a) * r1)}
            stroke={major ? p.aetherBright : mid ? p.aether : p.chrome}
            strokeWidth={major ? 1.3 : mid ? 0.8 : 0.45}
            opacity={major ? 0.95 : mid ? 0.55 : 0.28}
          />
        );
      })}
    </>
  );
}

function CardinalBrackets() {
  // Faint HUD brackets at N/E/S/W like the generated crop
  const arms = [
    { rot: 0, x: 50, y: 3 },
    { rot: 90, x: 97, y: 50 },
    { rot: 180, x: 50, y: 97 },
    { rot: 270, x: 3, y: 50 },
  ];
  return (
    <>
      {arms.map((a) => (
        <g key={a.rot} transform={`rotate(${a.rot} 50 50)`}>
          <path
            d="M46 4.5 L50 2.2 L54 4.5"
            fill="none"
            stroke={p.aetherBright}
            strokeWidth="0.7"
            opacity="0.55"
          />
          <line
            x1="50"
            y1="4.8"
            x2="50"
            y2="7.5"
            stroke={p.aether}
            strokeWidth="0.9"
            opacity="0.7"
          />
        </g>
      ))}
    </>
  );
}

/** Liquid v1 — thick nebula tube: multi-layer dashes, heavy bloom, soft fill. */
export function GaugeLiquidNebula({
  value = 842,
  label = "Aether stockpile",
  fill = 0.78,
  size = 118,
  className = "",
}: GaugeProps) {
  const uid = useId().replace(/:/g, "");
  const r = 40;
  const c = 2 * Math.PI * r;
  const filled = c * fill;
  const gap = c - filled;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${label} ${value}`}
    >
      <div
        className="pointer-events-none absolute -inset-[18%] rounded-full"
        style={{
          background: `radial-gradient(circle, ${p.aether}28 0%, ${p.violet}14 40%, transparent 70%)`,
          filter: "blur(8px)",
        }}
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`${uid}-liq`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a4a6a" />
            <stop offset="35%" stopColor={p.aether} />
            <stop offset="70%" stopColor={p.aetherBright} />
            <stop offset="100%" stopColor="#5ec8e8" />
          </linearGradient>
          <radialGradient id={`${uid}-core`} cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#152028" />
            <stop offset="100%" stopColor="#05070a" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="47.5" fill="none" stroke={p.chrome} strokeWidth="0.4" opacity="0.25" />
        <CardinalBrackets />
        <TickMarks />

        {/* Deep tube body */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#0d2a3a"
          strokeWidth="11"
          opacity="0.85"
        />

        {/* Soft outer nebula */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aether}
          strokeWidth="10"
          opacity="0.22"
          filter={`url(#${uid}-glow)`}
        />

        {/* Slow under-swirl */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${uid}-liq)`}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="18 10 8 16 12 14"
          className="hud-gauge-dash-slow"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          filter={`url(#${uid}-glow)`}
          opacity="0.55"
        />

        {/* Fast counter-swirl */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aetherBright}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="6 20 10 14"
          className="hud-gauge-dash-rev"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          opacity="0.45"
        />

        {/* Value fill — bright liquid arc */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${uid}-liq)`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`}
          transform="rotate(-90 50 50)"
          filter={`url(#${uid}-glow)`}
          opacity="0.92"
        />

        {/* Hot tip at fill head */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`3 ${c - 3}`}
          transform="rotate(-90 50 50)"
          filter={`url(#${uid}-glow)`}
          opacity="0.9"
          style={
            {
              strokeDashoffset: -(filled - 1.5),
            } as CSSProperties
          }
        />

        <circle
          cx="50"
          cy="50"
          r="30"
          fill={`url(#${uid}-core)`}
          stroke={`${p.aether}55`}
          strokeWidth="0.7"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <GaugeReadout value={value} label={label} size={size} />
      </div>
    </div>
  );
}

/** Liquid v2 — volumetric band + side flares matching the crop's lens sparks. */
export function GaugeLiquidFlare({
  value = 842,
  label = "Aether stockpile",
  fill = 0.78,
  size = 118,
  className = "",
}: GaugeProps) {
  const uid = useId().replace(/:/g, "");
  const r = 39.5;
  const c = 2 * Math.PI * r;
  const filled = c * fill;
  const gap = c - filled;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${label} ${value}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <filter id={`${uid}-bloom`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.8" result="b" />
            <feColorMatrix
              in="b"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0.05
                      0 0 1.2 0 0.1
                      0 0 0 1.1 0"
              result="c"
            />
            <feMerge>
              <feMergeNode in="c" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id={`${uid}-band`} cx="50%" cy="50%" r="50%">
            <stop offset="72%" stopColor="transparent" />
            <stop offset="78%" stopColor={p.aetherBright} stopOpacity="0.15" />
            <stop offset="86%" stopColor={p.aether} stopOpacity="0.9" />
            <stop offset="92%" stopColor={p.aetherBright} stopOpacity="0.75" />
            <stop offset="98%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id={`${uid}-core`} cx="40%" cy="36%" r="62%">
            <stop offset="0%" stopColor="#1a2834" />
            <stop offset="100%" stopColor="#040608" />
          </radialGradient>
          <linearGradient id={`${uid}-flare`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Soft violet mist */}
        <circle cx="50" cy="50" r="49" fill={p.violet} opacity="0.08" filter={`url(#${uid}-bloom)`} />

        {/* Volumetric energy annulus */}
        <circle
          cx="50"
          cy="50"
          r="44"
          fill={`url(#${uid}-band)`}
          className="hud-gauge-spin-slow"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          filter={`url(#${uid}-bloom)`}
        />

        <TickMarks count={32} r0Major={45.8} r0Minor={46.6} r1={48.4} />
        <CardinalBrackets />

        {/* Animated filament */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aetherBright}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="14 8 5 12 9 10"
          className="hud-gauge-dash"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          filter={`url(#${uid}-bloom)`}
          opacity="0.5"
        />

        {/* Fill */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aether}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`}
          transform="rotate(-90 50 50)"
          filter={`url(#${uid}-bloom)`}
          opacity="0.88"
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#e8fbff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={`${filled * 0.97} ${c - filled * 0.97}`}
          transform="rotate(-90 50 50)"
          opacity="0.55"
        />

        {/* Side lens flares (crop language) */}
        <line
          x1="8"
          y1="50"
          x2="22"
          y2="50"
          stroke={`url(#${uid}-flare)`}
          strokeWidth="1.4"
          className="hud-gauge-twinkle"
          opacity="0.85"
        />
        <line
          x1="78"
          y1="50"
          x2="92"
          y2="50"
          stroke={`url(#${uid}-flare)`}
          strokeWidth="1.4"
          className="hud-gauge-twinkle"
          style={{ animationDelay: "0.9s" } as CSSProperties}
          opacity="0.85"
        />
        <circle cx="12" cy="50" r="1.2" fill="#fff" filter={`url(#${uid}-bloom)`} />
        <circle cx="88" cy="50" r="1.2" fill="#fff" filter={`url(#${uid}-bloom)`} />

        <circle
          cx="50"
          cy="50"
          r="29.5"
          fill={`url(#${uid}-core)`}
          stroke={`${p.aether}44`}
          strokeWidth="0.8"
        />
        {/* Inner glow ring */}
        <circle
          cx="50"
          cy="50"
          r="29.5"
          fill="none"
          stroke={p.aether}
          strokeWidth="2"
          opacity="0.2"
          filter={`url(#${uid}-bloom)`}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <GaugeReadout value={value} label={label} size={size} />
      </div>
    </div>
  );
}

/** Liquid v3 — segmented energy cells + bright break at 12 o'clock like the crop. */
export function GaugeLiquidSegmented({
  value = 842,
  label = "Aether stockpile",
  fill = 0.78,
  size = 118,
  className = "",
}: GaugeProps) {
  const uid = useId().replace(/:/g, "");
  const r = 40.5;
  const c = 2 * Math.PI * r;
  const filled = c * fill;
  const gap = c - filled;
  const segments = 28;
  const segLen = c / segments;
  const gapLen = segLen * 0.22;
  const onLen = segLen - gapLen;

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${label} ${value}`}
    >
      <div
        className="pointer-events-none absolute -inset-[14%] rounded-full opacity-80"
        style={{
          background: `radial-gradient(circle, ${p.aether}22 0%, transparent 65%)`,
          filter: "blur(6px)",
        }}
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <filter id={`${uid}-g`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`${uid}-seg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={p.aetherBright} />
            <stop offset="50%" stopColor={p.aether} />
            <stop offset="100%" stopColor="#0e6a88" />
          </linearGradient>
          <radialGradient id={`${uid}-core`} cx="44%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#182430" />
            <stop offset="100%" stopColor="#05070a" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="48" fill="none" stroke={`${p.chrome}33`} strokeWidth="0.5" />
        <TickMarks count={40} />
        <CardinalBrackets />

        {/* Dark channel */}
        <circle cx="50" cy="50" r={r} fill="none" stroke="#0a1c28" strokeWidth="10" />

        {/* Segmented cells (rotating slowly) */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${uid}-seg)`}
          strokeWidth="8.5"
          strokeLinecap="butt"
          strokeDasharray={`${onLen} ${gapLen}`}
          className="hud-gauge-spin-slow"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          filter={`url(#${uid}-g)`}
          opacity="0.55"
        />

        {/* Continuous liquid overlay on filled portion */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aether}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${gap}`}
          transform="rotate(-90 50 50)"
          filter={`url(#${uid}-g)`}
          opacity="0.75"
        />

        {/* Bright break / fill head at top-ish of progress */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`4.5 ${c - 4.5}`}
          transform="rotate(-90 50 50)"
          filter={`url(#${uid}-g)`}
          style={{ strokeDashoffset: -(filled - 2) } as CSSProperties}
          opacity="0.95"
        />

        {/* Inner filament swirl */}
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={p.aetherBright}
          strokeWidth="2.5"
          strokeDasharray="3 11 5 9"
          className="hud-gauge-dash"
          style={{ transformOrigin: "50px 50px" } as CSSProperties}
          opacity="0.4"
        />

        <circle
          cx="50"
          cy="50"
          r="30"
          fill={`url(#${uid}-core)`}
          stroke={`${p.aether}50`}
          strokeWidth="0.75"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <GaugeReadout value={value} label={label} size={size} />
      </div>
    </div>
  );
}

const experiments: {
  id: GaugeApproach;
  title: string;
  thesis: string;
  Component: (props: GaugeProps) => ReactElement;
}[] = [
  {
    id: "liquid-nebula",
    title: "Thick nebula tube",
    thesis:
      "Multi-layer dashes at different speeds, heavy bloom, hot tip on the fill head — closest to a liquid pipe.",
    Component: GaugeLiquidNebula,
  },
  {
    id: "liquid-flare",
    title: "Volumetric + flares",
    thesis:
      "Radial energy band, stronger bloom, side lens sparks like the generated crop.",
    Component: GaugeLiquidFlare,
  },
  {
    id: "liquid-segmented",
    title: "Segmented plasma",
    thesis:
      "Cell segments under a continuous fill, bright break at the progress tip, denser reticle ticks.",
    Component: GaugeLiquidSegmented,
  },
];

export function AetherGaugeApproaches({
  onPick,
  active,
}: {
  onPick?: (id: GaugeApproach) => void;
  active?: GaugeApproach;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {experiments.map(({ id, title, thesis, Component }) => {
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
            <Component size={136} />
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
  approach = "liquid-nebula",
  ...props
}: GaugeProps & { approach?: GaugeApproach }) {
  if (approach === "liquid-flare") return <GaugeLiquidFlare {...props} />;
  if (approach === "liquid-segmented") return <GaugeLiquidSegmented {...props} />;
  return <GaugeLiquidNebula {...props} />;
}
