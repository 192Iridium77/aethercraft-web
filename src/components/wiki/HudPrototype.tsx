import Image from "next/image";
import type { CSSProperties } from "react";

const p = {
  void: "#12141c",
  plate: "rgba(12, 14, 24, 0.55)",
  chrome: "#d0d4de",
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
  health: "#4aa88a",
  sapphire: "#2a3a5c",
} as const;

const commands: {
  id: string;
  label: string;
  special?: boolean;
  icon: "atk" | "mov" | "bld" | "cor" | "rec" | "upg";
}[] = [
  { id: "atk", label: "Attack", icon: "atk" },
  { id: "mov", label: "Move", icon: "mov" },
  { id: "bld", label: "Build", icon: "bld" },
  { id: "cor", label: "Corrupt", icon: "cor", special: true },
  { id: "rec", label: "Recall", icon: "rec", special: true },
  { id: "upg", label: "Upgrade", icon: "upg", special: true },
];

function CmdIcon({ kind }: { kind: (typeof commands)[number]["icon"] }) {
  const stroke = "currentColor";
  switch (kind) {
    case "atk":
      return (
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none">
          <circle cx="12" cy="12" r="3" stroke={stroke} strokeWidth="1.6" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case "mov":
      return (
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none">
          <path d="M5 12h11M12 6l6 6-6 6" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "bld":
      return (
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none">
          <path d="M4 18h16M7 18V9l5-4 5 4v9" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "cor":
      return (
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none">
          <path
            d="M12 4c3 3 5 5 5 8a5 5 0 11-10 0c0-3 2-5 5-8z"
            stroke={stroke}
            strokeWidth="1.6"
          />
        </svg>
      );
    case "rec":
      return (
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none">
          <circle cx="12" cy="12" r="6" stroke={stroke} strokeWidth="1.6" />
          <path d="M12 8v4l2.5 1.5" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
    case "upg":
      return (
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%]" fill="none">
          <path d="M7 16l5-8 5 8M9.5 12h5" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
  }
}

function Vital({
  label,
  value,
  max,
  color,
  icon,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
  icon: "hp" | "mp";
}) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="flex items-center gap-2">
      <span
        className="flex h-3.5 w-3.5 shrink-0 items-center justify-center"
        style={{ color }}
        aria-hidden
      >
        {icon === "hp" ? (
          <svg viewBox="0 0 12 12" className="h-full w-full" fill="currentColor">
            <path d="M6 10.5S1.5 7.4 1.5 4.2A2.5 2.5 0 016 2.2a2.5 2.5 0 014.5 2C10.5 7.4 6 10.5 6 10.5z" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M6 1.5v9M3 4.5h6M4 7.5h4" />
          </svg>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="mb-0.5 flex justify-between text-[9px] tracking-wide" style={{ color: p.muted }}>
          <span>{label}</span>
          <span style={{ color: p.copy }}>
            {value} / {max}
          </span>
        </div>
        <div className="h-[3px] overflow-hidden rounded-full bg-black/50">
          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color, boxShadow: `0 0 8px ${color}` }} />
        </div>
      </div>
    </div>
  );
}

/** HTML/CSS HUD prototype — consciousness layout, Split crystal materials. */
export function HudPrototype() {
  return (
    <div className="overflow-hidden border border-accent/30 bg-black">
      <div
        className="relative aspect-video w-full overflow-hidden font-reading"
        style={{ background: p.void, color: p.copy }}
      >
        {/* Playfield wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, #1c2a3a 0%, transparent 55%), radial-gradient(circle at 62% 48%, rgba(30,182,212,0.12), transparent 35%), radial-gradient(circle at 30% 55%, rgba(122,106,176,0.1), transparent 32%)",
          }}
        />
        <div className="pointer-events-none absolute top-[38%] left-[44%] h-[14%] w-[12%] rounded-full border border-cyan-300/25 bg-cyan-400/[0.06] shadow-[0_0_36px_rgba(30,182,212,0.2)]" />

        {/* Objectives — top left */}
        <div className="absolute top-4 left-5 max-w-[240px]">
          <div className="mb-3 flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full border"
              style={{
                borderColor: `${p.aether}88`,
                boxShadow: `0 0 12px ${p.aether}55`,
                color: p.aetherBright,
              }}
            >
              <span className="text-[10px]">◇</span>
            </span>
            <div>
              <p className="font-sans text-[11px] tracking-[0.28em]" style={{ color: p.copy }}>
                AETHERCRAFT
              </p>
              <div
                className="mt-1 h-px w-28"
                style={{
                  background: `linear-gradient(90deg, ${p.aether}, transparent)`,
                  boxShadow: `0 0 6px ${p.aether}`,
                }}
              />
            </div>
          </div>
          <div className="space-y-2 text-[11px]">
            <div>
              <p className="mb-0.5 flex items-center gap-1.5" style={{ color: p.aether }}>
                <span className="text-[8px]">◇</span> Main Objective
              </p>
              <p className="pl-3" style={{ color: p.copy }}>
                • Secure the Aether Wells (2/3)
              </p>
            </div>
            <div>
              <p className="mb-0.5 flex items-center gap-1.5" style={{ color: p.aether }}>
                <span className="text-[8px]">◇</span> Optional
              </p>
              <p className="pl-3" style={{ color: p.muted }}>
                • Destroy the Void Spire
              </p>
            </div>
          </div>
        </div>

        {/* Aether stockpile — CSS circular gauge */}
        <div className="absolute top-3 right-5 flex flex-col items-center">
          <div
            className="relative flex h-[88px] w-[88px] items-center justify-center rounded-full md:h-[104px] md:w-[104px]"
            style={{
              background: `radial-gradient(circle, rgba(12,14,24,0.75) 42%, transparent 43%), conic-gradient(from -90deg, ${p.aether} 0 72%, ${p.sapphire} 72% 100%)`,
              boxShadow: `0 0 28px ${p.aether}44, inset 0 0 20px rgba(0,0,0,0.5)`,
            }}
          >
            <div
              className="absolute inset-[7px] rounded-full"
              style={{
                border: `1px solid ${p.aether}55`,
                background: "rgba(8,10,16,0.82)",
              }}
            />
            <div className="relative z-10 text-center">
              <p
                className="font-sans text-xl font-semibold md:text-2xl"
                style={{ color: p.aetherBright, textShadow: `0 0 14px ${p.aether}` }}
              >
                842
              </p>
              <p className="text-[8px] tracking-[0.14em] uppercase" style={{ color: p.muted }}>
                Aether
              </p>
            </div>
          </div>
        </div>

        {/*
          Bottom: selection squares above portrait (left) · vitals · commands · minimap (right)
        */}
        <div className="absolute right-4 bottom-4 left-4 grid grid-cols-[1fr_auto_1fr] items-end gap-3 md:gap-4">
          {/* Left corner: multi-select above portrait + vitals */}
          <div className="flex min-w-0 max-w-[300px] flex-col gap-4 justify-self-start md:max-w-[340px]">
            {/* Selected unit squares — lifted above portrait details */}
            <div className="flex items-end gap-1.5 self-start">
              {[
                { id: "u0", active: true, hp: 0.62 },
                { id: "u1", active: false, hp: 1 },
                { id: "u2", active: false, hp: 1 },
                { id: "u3", active: false, hp: 0.9 },
              ].map((u) => (
                <div
                  key={u.id}
                  className="flex flex-col gap-0.5"
                  style={{ width: u.active ? 40 : 32 }}
                >
                  <div
                    className="relative overflow-hidden rounded-[3px]"
                    style={{
                      height: u.active ? 40 : 32,
                      border: `1px solid ${u.active ? p.aether : `${p.chrome}44`}`,
                      background: `linear-gradient(160deg, ${p.sapphire}, #0a0e14)`,
                      boxShadow: u.active ? `0 0 10px ${p.aether}55` : undefined,
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-50"
                      style={{
                        background:
                          "radial-gradient(circle at 40% 30%, rgba(212,244,250,0.35), transparent 60%)",
                      }}
                    />
                    <span
                      className="absolute inset-0 flex items-center justify-center font-sans text-[10px]"
                      style={{ color: p.aetherBright }}
                    >
                      {u.id === "u0" ? "A" : "·"}
                    </span>
                  </div>
                  <div className="h-[2px] overflow-hidden rounded-full bg-black/50">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${u.hp * 100}%`,
                        background: p.aether,
                        boxShadow: `0 0 4px ${p.aether}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-end gap-3">
              <div
                className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full md:h-[84px] md:w-[84px]"
                style={{
                  border: `1px solid ${p.aether}77`,
                  boxShadow: `0 0 20px ${p.aether}44, inset 0 0 16px ${p.aether}22`,
                  background: `radial-gradient(circle at 40% 30%, ${p.sapphire}, #0a0e14)`,
                }}
              >
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 40%, rgba(212,244,250,0.35), transparent 55%)",
                  }}
                />
                <div className="absolute inset-[18%] rounded-full border border-cyan-200/20" />
                <div className="absolute inset-[8%] rounded-full border border-cyan-200/10" />
                <p
                  className="absolute inset-0 flex items-center justify-center font-sans text-lg tracking-widest"
                  style={{ color: p.aetherBright }}
                >
                  A
                </p>
              </div>

              <div className="min-w-0 flex-1 pb-0.5">
                <p className="font-sans text-sm tracking-[0.2em]" style={{ color: p.copy }}>
                  AERITH
                </p>
                <p className="mb-2 text-[10px]" style={{ color: p.muted }}>
                  Consciousness Weaver
                </p>
                <div className="space-y-1.5">
                  <Vital label="Health" value={120} max={120} color={p.health} icon="hp" />
                  <Vital label="Energy" value={80} max={100} color={p.aether} icon="mp" />
                  <div className="pt-0.5">
                    <div
                      className="mb-0.5 flex justify-between text-[9px] tracking-wide"
                      style={{ color: p.muted }}
                    >
                      <span>Aether density</span>
                      <span style={{ color: p.aetherBright }}>68%</span>
                    </div>
                    <div
                      className="relative h-[3px] overflow-hidden rounded-full"
                      style={{ background: "rgba(0,0,0,0.55)" }}
                    >
                      <div
                        className="absolute inset-y-0 left-0 w-[68%]"
                        style={{
                          background: `linear-gradient(90deg, ${p.sapphire}, ${p.aether}, ${p.aetherBright})`,
                          boxShadow: `0 0 10px ${p.aether}`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Diamond commands — centered in the bottom bar */}
          <div className="relative flex shrink-0 items-end justify-self-center pb-1">
            <div
              className="absolute top-1/2 right-2 left-2 h-8 -translate-y-1/2 rounded-full"
              style={{
                background: "rgba(8,10,18,0.72)",
                border: `1px solid ${p.chrome}22`,
                boxShadow: `inset 0 0 16px rgba(30,182,212,0.12)`,
              }}
            />
            <div className="relative flex items-center gap-1 px-2 py-1 md:gap-1.5">
              {commands.map((c) => {
                const accent = c.special ? p.violet : p.aether;
                return (
                  <button
                    key={c.id}
                    type="button"
                    title={c.label}
                    className="group relative flex h-11 w-11 items-center justify-center md:h-12 md:w-12"
                  >
                    <span
                      className="absolute inset-[10%] rotate-45 rounded-[3px] transition-shadow group-hover:shadow-[0_0_16px_var(--glow)]"
                      style={
                        {
                          ["--glow" as string]: accent,
                          background: "rgba(12,14,24,0.9)",
                          border: `1px solid ${accent}`,
                          boxShadow: `0 0 10px ${accent}55, inset 0 0 10px ${accent}22`,
                        } as CSSProperties
                      }
                    />
                    <span
                      className="relative z-10 flex items-center justify-center"
                      style={{ color: p.aetherBright }}
                    >
                      <CmdIcon kind={c.icon} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimap — right */}
          <div
            className="relative h-[108px] w-[108px] shrink-0 justify-self-end rounded-full md:h-[128px] md:w-[128px]"
            style={{
              border: `1px solid ${p.chrome}66`,
              boxShadow: `0 0 24px ${p.violet}33, inset 0 0 24px rgba(0,0,0,0.55)`,
              background:
                "radial-gradient(circle at 40% 45%, #243040 0%, #121820 60%, #0a0e14 100%)",
            }}
          >
            <div
              className="absolute inset-2 rounded-full"
              style={{ border: `1px solid ${p.aether}33` }}
            />
            <span className="absolute top-[28%] left-[34%] h-1.5 w-1.5 rounded-sm" style={{ background: p.aether, boxShadow: `0 0 6px ${p.aether}` }} />
            <span className="absolute top-[46%] left-[52%] h-1.5 w-1.5 rounded-sm" style={{ background: p.aether, boxShadow: `0 0 6px ${p.aether}` }} />
            <span className="absolute top-[58%] left-[30%] h-1.5 w-1.5 rotate-45" style={{ background: p.violet, boxShadow: `0 0 6px ${p.violet}` }} />
            <span className="absolute top-[40%] left-[68%] h-1.5 w-1.5 rotate-45" style={{ background: p.violet, boxShadow: `0 0 6px ${p.violet}` }} />
            <div
              className="absolute top-[22%] left-[38%] h-0 w-0 border-l-[18px] border-r-[18px] border-b-[28px] border-l-transparent border-r-transparent"
              style={{ borderBottomColor: "rgba(212,244,250,0.22)" }}
            />
            <span
              className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px]"
              style={{ color: p.aetherBright }}
            >
              N
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-3">
        <p className="font-reading text-sm text-white/65">
          Selection squares above the left portrait · commands center · lens
          minimap right. Density under vitals.
        </p>
      </div>
    </div>
  );
}

export function HudLayoutRef() {
  return (
    <div className="overflow-hidden border border-white/10 bg-black/40">
      <div className="relative aspect-video w-full bg-black">
        <Image
          src="/wiki/hud/layout-ref.png"
          alt="Locked Leonardo layout reference"
          fill
          className="object-contain"
          sizes="(min-width: 768px) 60vw, 100vw"
          unoptimized
        />
      </div>
      <p className="font-reading border-t border-white/10 px-4 py-3 text-sm text-white/55">
        Layout reference for silhouette only.
      </p>
    </div>
  );
}

export type HudRefPart = {
  id: string;
  src: string;
  label: string;
  note: string;
  w: number;
  h: number;
};

export const hudRefParts: HudRefPart[] = [
  {
    id: "objectives",
    src: "/wiki/hud/refs/objectives.png",
    label: "Objectives",
    note: "Top-left language",
    w: 327,
    h: 167,
  },
  {
    id: "aether-gauge",
    src: "/wiki/hud/refs/aether-gauge.png",
    label: "Aether stockpile",
    note: "Top-right circular gauge",
    w: 284,
    h: 293,
  },
  {
    id: "minimap",
    src: "/wiki/hud/refs/minimap.png",
    label: "Lens minimap",
    note: "Bottom-right",
    w: 301,
    h: 356,
  },
  {
    id: "portrait",
    src: "/wiki/hud/refs/portrait.png",
    label: "Portrait + vitals",
    note: "Hologram language for the selection block",
    w: 445,
    h: 203,
  },
  {
    id: "commands",
    src: "/wiki/hud/refs/commands.png",
    label: "Diamond icons",
    note: "Shape + cyan/violet split",
    w: 931,
    h: 196,
  },
  {
    id: "commands-layout",
    src: "/wiki/hud/refs/commands-layout.png",
    label: "Command row sit",
    note: "How the buttons sit as a connected band",
    w: 253,
    h: 79,
  },
  {
    id: "density",
    src: "/wiki/hud/refs/density.png",
    label: "Density energy",
    note: "Look for the under-vitals meter (scaled down)",
    w: 979,
    h: 158,
  },
];

export function HudRefGallery() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {hudRefParts.map((part) => (
        <li
          key={part.id}
          className="flex flex-col border border-white/10 bg-black/30"
        >
          <div className="relative flex aspect-[4/3] items-center justify-center bg-[#0a0e14] p-3">
            <Image
              src={part.src}
              alt={part.label}
              width={part.w}
              height={part.h}
              className="max-h-full max-w-full object-contain"
              unoptimized
            />
          </div>
          <div className="border-t border-white/10 p-3">
            <h3 className="text-sm md:text-base">{part.label}</h3>
            <p className="font-reading mt-1 text-xs text-white/55">{part.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
