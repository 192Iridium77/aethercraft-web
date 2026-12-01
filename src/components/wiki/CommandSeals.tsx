"use client";

import type { CSSProperties } from "react";
import {
  CommandIcon,
  type CommandIconKind,
} from "@/components/wiki/CommandIcons";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  chrome: "#d0d4de",
  sapphire: "#2a3a5c",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

export type CommandSealDef = {
  id: string;
  label: string;
  special?: boolean;
  icon: CommandIconKind;
};

export const defaultCommands: CommandSealDef[] = [
  { id: "atk", label: "Attack", icon: "atk" },
  { id: "mov", label: "Move", icon: "mov" },
  { id: "bld", label: "Build", icon: "bld" },
  { id: "cor", label: "Corrupt", icon: "cor", special: true },
  { id: "rec", label: "Recall", icon: "rec", special: true },
  { id: "upg", label: "Upgrade", icon: "upg", special: true },
];

type RowProps = {
  commands?: CommandSealDef[];
  className?: string;
};

function accentFor(c: CommandSealDef) {
  return c.special ? p.violet : p.aether;
}

/** Locked: double diamond seals with labels + cyan/violet split tray. */
export function CommandSeals({
  commands = defaultCommands,
  className = "",
}: RowProps) {
  const mid = Math.ceil(commands.length / 2);
  return (
    <div className={`relative flex shrink-0 items-end justify-center pb-1 ${className}`}>
      <div
        className="absolute inset-x-0 bottom-0 top-[18%] rounded-[2px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,28,42,0.55) 0%, rgba(8,10,18,0.88) 100%)",
          border: `1px solid ${p.chrome}33`,
          clipPath: "polygon(2% 0, 98% 0, 100% 100%, 0 100%)",
          boxShadow: `inset 0 0 24px ${p.aether}14, 0 0 20px rgba(0,0,0,0.4)`,
        }}
      />
      <div
        className="absolute top-[22%] bottom-[8%] left-1/2 w-px -translate-x-1/2"
        style={{
          background: `linear-gradient(180deg, transparent, ${p.chrome}55, transparent)`,
        }}
      />
      <div className="relative flex items-end gap-2 px-3 pt-2 pb-2 md:gap-2.5">
        {commands.map((c, i) => {
          const accent = accentFor(c);
          return (
            <button
              key={c.id}
              type="button"
              title={c.label}
              className="group relative flex w-12 flex-col items-center gap-1.5 md:w-[52px]"
            >
              <span className="relative flex h-11 w-11 items-center justify-center md:h-12 md:w-12">
                <span
                  className="absolute inset-[6%] rotate-45 rounded-[2px]"
                  style={{
                    border: `1px solid ${accent}55`,
                    transform: "rotate(45deg) translate(2px, -2px)",
                    opacity: 0.7,
                  }}
                />
                <span
                  className="absolute inset-[12%] rotate-45 rounded-[2px] transition-shadow group-hover:shadow-[0_0_18px_var(--glow)]"
                  style={
                    {
                      ["--glow" as string]: accent,
                      background: `linear-gradient(145deg, ${p.sapphire}cc, #06080e 70%)`,
                      border: `1.5px solid ${accent}`,
                      boxShadow: `0 0 12px ${accent}66, inset 0 0 12px ${accent}28`,
                    } as CSSProperties
                  }
                />
                <span
                  className="relative z-10 flex items-center justify-center"
                  style={{
                    color: p.aetherBright,
                    filter: `drop-shadow(0 0 5px ${accent}) drop-shadow(0 0 10px ${accent}88)`,
                  }}
                >
                  <CommandIcon kind={c.icon} />
                </span>
              </span>
              <span
                className="font-reading text-[7px] tracking-[0.14em] uppercase md:text-[8px]"
                style={{ color: i < mid ? p.aetherBright : `${p.violet}dd` }}
              >
                {c.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
