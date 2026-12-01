"use client";

/** Split crystal palette — shared with the locked HUD chrome. */
export const crystal = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  violetBright: "#c4b8e8",
  chrome: "#d0d4de",
  track: "rgba(6, 10, 16, 0.72)",
} as const;

type Props = {
  /** 0–1 */
  hp: number;
  /** ally HP = bright cyan, energy = mid aether, enemy = violet */
  side?: "ally" | "energy" | "enemy";
  /** chip strip under selection avatars */
  size?: "chip" | "world" | "vital";
  className?: string;
  width?: number | string;
};

/**
 * Crystal HP bar — cyan/violet filament fill, chrome track, diamond caps.
 * Replaces generic green/red RTS bars.
 */
export function CrystalHpBar({
  hp,
  side = "ally",
  size = "chip",
  className = "",
  width = "100%",
}: Props) {
  const fill = Math.max(0.06, Math.min(1, hp));
  const color =
    side === "enemy"
      ? crystal.violetBright
      : side === "energy"
        ? crystal.aether
        : crystal.aetherBright;
  const glow =
    side === "enemy"
      ? crystal.violet
      : side === "energy"
        ? crystal.aether
        : crystal.aether;
  const h = size === "world" ? 3 : size === "vital" ? 2 : 2;
  const cap = size === "world" ? 3.5 : 2.5;

  return (
    <div
      className={`relative flex items-center gap-[2px] ${className}`}
      style={{ width }}
      aria-hidden
    >
      <span
        className="shrink-0 rotate-45"
        style={{
          width: cap,
          height: cap,
          background: color,
          boxShadow: `0 0 5px ${glow}`,
        }}
      />
      <div
        className="relative min-w-0 flex-1 overflow-hidden"
        style={{
          height: h,
          background: crystal.track,
          boxShadow: `inset 0 0 0 1px ${crystal.chrome}33`,
        }}
      >
        <div
          className="h-full"
          style={{
            width: `${fill * 100}%`,
            background: `linear-gradient(90deg, ${glow}, ${color})`,
            boxShadow: `0 0 6px ${glow}, 0 0 12px ${glow}88`,
          }}
        />
        {/* Soft filament sheen */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0"
          style={{
            width: `${fill * 100}%`,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.45), transparent 55%)",
            opacity: 0.55,
          }}
        />
      </div>
      <span
        className="shrink-0 rotate-45"
        style={{
          width: cap,
          height: cap,
          background: color,
          boxShadow: `0 0 5px ${glow}`,
          opacity: 0.85,
        }}
      />
    </div>
  );
}
