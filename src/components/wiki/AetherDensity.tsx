"use client";

import { useEffect, useId, useMemo, useState } from "react";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  electric: "#5ad8f0",
} as const;

type Props = {
  /** 0–100 density — scales amplitude / glow */
  value?: number;
  className?: string;
};

function sampleSine({
  x0,
  x1,
  y,
  amp,
  cycles,
  phase,
  samples = 56,
}: {
  x0: number;
  x1: number;
  y: number;
  amp: number;
  cycles: number;
  phase: number;
  samples?: number;
}) {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = x0 + (x1 - x0) * t;
    const env = Math.sin(Math.PI * t);
    pts.push({
      x,
      y: y + Math.sin(t * Math.PI * 2 * cycles + phase) * amp * env,
    });
  }
  return pts;
}

function ribbonPath(
  upper: { x: number; y: number }[],
  lower: { x: number; y: number }[],
) {
  let d = `M${upper[0].x.toFixed(2)} ${upper[0].y.toFixed(2)}`;
  for (let i = 1; i < upper.length; i++) {
    d += ` L${upper[i].x.toFixed(2)} ${upper[i].y.toFixed(2)}`;
  }
  for (let i = lower.length - 1; i >= 0; i--) {
    d += ` L${lower[i].x.toFixed(2)} ${lower[i].y.toFixed(2)}`;
  }
  return `${d} Z`;
}

function strokePath(pts: { x: number; y: number }[]) {
  return pts
    .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
    .join(" ");
}

function DiamondNode({ cx, cy }: { cx: number; cy: number }) {
  const s = 1.9;
  return (
    <g>
      <path
        d={`M${cx} ${cy - s} L${cx + s} ${cy} L${cx} ${cy + s} L${cx - s} ${cy} Z`}
        fill="rgba(6,10,14,0.85)"
        stroke={p.aetherBright}
        strokeWidth="0.45"
        strokeDasharray="none"
        opacity="0.9"
      />
      <path
        d={`M${cx} ${cy - s * 0.4} L${cx + s * 0.4} ${cy} L${cx} ${cy + s * 0.4} L${cx - s * 0.4} ${cy} Z`}
        fill={p.aetherBright}
      />
    </g>
  );
}

/** Tiny cross sparkle — glitter, not a stroke dash. */
function Sparkle({
  x,
  y,
  size,
  delay,
}: {
  x: number;
  y: number;
  size: number;
  delay: string;
}) {
  return (
    <g className="hud-density-sparkle" style={{ animationDelay: delay }}>
      <line
        x1={x - size}
        y1={y}
        x2={x + size}
        y2={y}
        stroke="#ffffff"
        strokeWidth="0.35"
        strokeLinecap="round"
        strokeDasharray="none"
      />
      <line
        x1={x}
        y1={y - size}
        x2={x}
        y2={y + size}
        stroke="#ffffff"
        strokeWidth="0.35"
        strokeLinecap="round"
        strokeDasharray="none"
      />
      <circle cx={x} cy={y} r={size * 0.22} fill="#ffffff" />
    </g>
  );
}

/**
 * Aether density — long thin standing-wave ribbon with glitter sparkles.
 * Filaments stay solid continuous strokes (never dashed).
 */
export function AetherDensity({ value = 68, className = "" }: Props) {
  const uid = useId().replace(/:/g, "");
  const fill = Math.max(0.15, Math.min(1, value / 100));
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    let start = 0;
    let last = 0;
    const tick = (t: number) => {
      if (!start) start = t;
      if (t - last > 33) {
        last = t;
        setPhase(((t - start) / 1000) * 1.2);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Long ribbon — nearly full viewBox width
  const x0 = 4;
  const x1 = 96;
  const mid = 14;
  // Thin amplitude
  const baseAmp = 2.2 + fill * 2.4;

  const geom = useMemo(() => {
    const a = sampleSine({
      x0,
      x1,
      y: mid,
      amp: baseAmp,
      cycles: 2.6,
      phase,
    });
    const b = sampleSine({
      x0,
      x1,
      y: mid,
      amp: baseAmp * 0.9,
      cycles: 2.6,
      phase: phase + Math.PI * 0.55,
    });
    const core = sampleSine({
      x0,
      x1,
      y: mid,
      amp: baseAmp * 0.4,
      cycles: 2.6,
      phase: phase + 0.12,
    });
    const upper = a.map((pa, i) => ({
      x: pa.x,
      y: Math.min(pa.y, b[i].y) - 0.25,
    }));
    const lower = a.map((pa, i) => ({
      x: pa.x,
      y: Math.max(pa.y, b[i].y) + 0.25,
    }));

    // Dense irregular glitter — staggered blink, not a dotted stroke
    const sparkles = [
      0.05, 0.1, 0.15, 0.21, 0.26, 0.31, 0.37, 0.42, 0.48, 0.53, 0.58, 0.64,
      0.69, 0.74, 0.8, 0.85, 0.9, 0.95,
    ].map((t, i) => {
      const idx = Math.round(t * (core.length - 1));
      const pt = core[idx];
      return {
        x: pt.x + (((i * 37) % 9) - 4) * 0.18,
        y: pt.y + (((i * 23) % 7) - 3) * 0.7,
        size: i % 4 === 0 ? 1.4 : i % 3 === 0 ? 1.05 : 0.7,
        delay: `${((i * 0.17) % 2.1).toFixed(2)}s`,
      };
    });

    return {
      ribbon: ribbonPath(upper, lower),
      strokeA: strokePath(a),
      strokeB: strokePath(b),
      strokeCore: strokePath(core),
      sparkles,
    };
  }, [baseAmp, phase]);

  return (
    <div
      className={`w-full pt-0.5 ${className}`}
      aria-label={`Aether density ${value}%`}
    >
      <div className="relative mx-auto h-6 w-full">
        <svg
          viewBox="0 0 100 28"
          className="absolute inset-0 h-full w-full overflow-visible"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <filter
              id={`${uid}-glow`}
              x="-20%"
              y="-200%"
              width="140%"
              height="500%"
            >
              <feGaussianBlur stdDeviation="1.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter
              id={`${uid}-bloom`}
              x="-60%"
              y="-220%"
              width="220%"
              height="540%"
            >
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={p.aether} stopOpacity="0" />
              <stop offset="12%" stopColor={p.aether} stopOpacity="0.28" />
              <stop offset="50%" stopColor={p.aetherBright} stopOpacity="0.55" />
              <stop offset="88%" stopColor={p.aether} stopOpacity="0.28" />
              <stop offset="100%" stopColor={p.aether} stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`${uid}-core`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="40%" stopColor={p.aetherBright} stopOpacity="0.7" />
              <stop offset="100%" stopColor={p.aether} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-axis`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={p.aetherBright} stopOpacity="0" />
              <stop offset="15%" stopColor={p.aetherBright} stopOpacity="0.25" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="85%" stopColor={p.aetherBright} stopOpacity="0.25" />
              <stop offset="100%" stopColor={p.aetherBright} stopOpacity="0" />
            </linearGradient>
          </defs>

          <ellipse
            cx="50"
            cy={mid}
            rx="44"
            ry={2.2 + fill * 1.6}
            fill={p.aether}
            opacity={0.1 + fill * 0.08}
            className="hud-density-bed"
          />

          <line
            x1={x0}
            y1={mid}
            x2={x1}
            y2={mid}
            stroke={`url(#${uid}-axis)`}
            strokeWidth="0.35"
            strokeDasharray="none"
            opacity="0.75"
          />

          <g filter={`url(#${uid}-glow)`}>
            <path d={geom.ribbon} fill={`url(#${uid}-ribbon)`} opacity="0.75" />
            <path
              d={geom.strokeA}
              fill="none"
              stroke={p.electric}
              strokeWidth="0.95"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="none"
              opacity="0.85"
            />
            <path
              d={geom.strokeB}
              fill="none"
              stroke={p.aetherBright}
              strokeWidth="0.95"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="none"
              opacity="0.8"
            />
            <path
              d={geom.strokeCore}
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="none"
              opacity="0.95"
            />
          </g>

          <g filter={`url(#${uid}-bloom)`} className="hud-density-flare">
            <ellipse
              cx="50"
              cy={mid}
              rx={5 + fill * 2}
              ry={1.6 + fill}
              fill={`url(#${uid}-core)`}
            />
            <circle cx="50" cy={mid} r="0.7" fill="#ffffff" opacity="0.95" />
          </g>

          {/* Glitter — cross sparkles, staggered blink (not a dotted stroke) */}
          {geom.sparkles.map((s, i) => (
            <Sparkle key={i} x={s.x} y={s.y} size={s.size} delay={s.delay} />
          ))}

          <DiamondNode cx={2.8} cy={mid} />
          <DiamondNode cx={97.2} cy={mid} />
        </svg>
      </div>

      <div className="mt-0.5 flex items-center justify-center gap-2">
        <span
          className="h-px flex-1 max-w-[3.5rem]"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(212,244,250,0.55))`,
          }}
        />
        <span
          className="h-1 w-1 rotate-45 shrink-0"
          style={{ background: p.aetherBright, boxShadow: `0 0 4px ${p.aether}` }}
        />
        <p
          className="shrink-0 font-reading text-[7px] tracking-[0.28em] uppercase"
          style={{ color: "rgba(232,236,244,0.88)" }}
        >
          Aether density
        </p>
        <span
          className="h-1 w-1 rotate-45 shrink-0"
          style={{ background: p.aetherBright, boxShadow: `0 0 4px ${p.aether}` }}
        />
        <span
          className="h-px flex-1 max-w-[3.5rem]"
          style={{
            background: `linear-gradient(90deg, rgba(212,244,250,0.55), transparent)`,
          }}
        />
      </div>
    </div>
  );
}
