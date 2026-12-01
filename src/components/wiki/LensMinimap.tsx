"use client";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  chrome: "#d0d4de",
} as const;

type Props = {
  size?: number;
  className?: string;
};

const friendlies = [
  { top: "30%", left: "36%" },
  { top: "48%", left: "50%" },
  { top: "40%", left: "44%" },
];
const hostiles = [
  { top: "42%", left: "68%" },
  { top: "56%", left: "64%" },
  { top: "50%", left: "76%" },
];

function MapTerrain() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-full">
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 58% 38%, #2a4050 0%, transparent 42%),
            radial-gradient(ellipse at 35% 60%, #1a3040 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, #152030 0%, #0a1018 55%, #030508 100%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse at 32% 55%, rgba(30,182,212,0.14), transparent 38%),
            radial-gradient(ellipse at 72% 42%, rgba(122,106,176,0.2), transparent 36%)
          `,
        }}
      />
      <div
        className="absolute inset-0 rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, transparent 20%, rgba(8,12,20,0.55) 70%, rgba(2,4,8,0.85) 100%)",
        }}
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <polygon
          points="28,22 58,38 48,62 22,48"
          fill="rgba(212,244,250,0.06)"
          stroke={p.aetherBright}
          strokeWidth="0.7"
          opacity="0.85"
        />
      </svg>
      {friendlies.map((u, i) => (
        <span
          key={`f${i}`}
          className="absolute h-1.5 w-1.5 rotate-45"
          style={{
            top: u.top,
            left: u.left,
            background: p.aetherBright,
            boxShadow: `0 0 6px ${p.aether}, 0 0 12px ${p.aether}`,
          }}
        />
      ))}
      {hostiles.map((u, i) => (
        <span
          key={`h${i}`}
          className="absolute h-1.5 w-1.5 rotate-45"
          style={{
            top: u.top,
            left: u.left,
            background: "#d0b0f0",
            boxShadow: `0 0 6px ${p.violet}, 0 0 12px ${p.violet}`,
          }}
        />
      ))}
    </div>
  );
}

function GlassOptics() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background: `
            radial-gradient(circle at 50% 50%,
              transparent 52%,
              rgba(180, 210, 230, 0.08) 68%,
              rgba(212, 244, 250, 0.35) 82%,
              rgba(255, 255, 255, 0.55) 92%,
              rgba(140, 180, 210, 0.25) 97%,
              transparent 100%)
          `,
          mixBlendMode: "screen",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          boxShadow: `
            inset 0 0 0 1px rgba(212,244,250,0.25),
            inset 0 0 18px rgba(0,0,0,0.55),
            inset 0 0 40px rgba(0,0,0,0.35)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background: `
            radial-gradient(ellipse 55% 40% at 22% 78%,
              rgba(255,255,255,0.7) 0%,
              rgba(180,230,255,0.35) 25%,
              transparent 55%),
            radial-gradient(ellipse 30% 55% at 12% 55%,
              rgba(160,220,255,0.25) 0%,
              transparent 50%)
          `,
          mixBlendMode: "screen",
        }}
      />
      <div
        className="pointer-events-none absolute top-[14%] right-[18%] h-[12%] w-[18%] rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(255,255,255,0.55), transparent 70%)",
          filter: "blur(1.5px)",
          mixBlendMode: "screen",
        }}
      />
      <div
        className="pointer-events-none absolute top-[22%] left-[20%] h-1 w-1 rounded-full"
        style={{
          background: "#fff",
          boxShadow: `0 0 6px #fff, 0 0 12px ${p.aetherBright}`,
          opacity: 0.7,
        }}
      />
    </>
  );
}

/** Locked lens minimap — convex glass optic. */
export function LensMinimap({ size = 128, className = "" }: Props) {
  return (
    <div
      className={`relative aspect-square shrink-0 ${className}`}
      style={{ width: size, maxWidth: "100%" }}
      aria-label="Minimap"
    >
      <div
        className="pointer-events-none absolute -inset-[12%] rounded-full"
        style={{
          background: `radial-gradient(circle, ${p.aether}18 0%, ${p.violet}10 40%, transparent 70%)`,
          filter: "blur(8px)",
        }}
      />

      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `
            radial-gradient(circle at 35% 30%,
              rgba(220,240,255,0.55) 0%,
              rgba(80,140,180,0.25) 18%,
              rgba(20,40,60,0.5) 35%,
              rgba(10,16,24,0.85) 48%,
              transparent 52%),
            radial-gradient(circle at 70% 75%,
              rgba(180,210,240,0.35) 0%,
              transparent 30%)
          `,
          WebkitMask:
            "radial-gradient(farthest-side, transparent 68%, #000 72%, #000 96%, transparent 100%)",
          mask: "radial-gradient(farthest-side, transparent 68%, #000 72%, #000 96%, transparent 100%)",
          boxShadow: "0 0 20px rgba(160,210,240,0.25)",
        }}
      />

      <div
        className="absolute inset-[11%] overflow-hidden rounded-full"
        style={{
          boxShadow: "inset 0 0 24px rgba(0,0,0,0.8)",
          transform: "scale(1.02)",
        }}
      >
        <div className="hud-lens-bulge absolute inset-0">
          <MapTerrain />
        </div>
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 40%, rgba(4,8,12,0.45) 72%, rgba(2,4,8,0.85) 100%)",
          }}
        />
      </div>

      <GlassOptics />

      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{ border: `1px solid ${p.chrome}50` }}
      />
      <div
        className="pointer-events-none absolute inset-[3px] rounded-full"
        style={{ border: "1px solid rgba(212,244,250,0.35)" }}
      />
      <span
        className="absolute top-1/2 left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45"
        style={{
          border: `1px solid ${p.aetherBright}`,
          background: "rgba(6,8,12,0.9)",
          boxShadow: `0 0 8px ${p.aether}`,
        }}
      />
      <span
        className="absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 translate-y-[2px]"
        style={{
          background: `linear-gradient(transparent, ${p.aetherBright})`,
          boxShadow: `0 0 4px ${p.aether}`,
        }}
      />
      <span
        className="absolute top-[8%] right-[12%] h-2 w-2 rotate-45"
        style={{
          border: `1px solid ${p.aether}88`,
          boxShadow: `0 0 6px ${p.aether}55`,
        }}
      />
    </div>
  );
}
