"use client";

import Image from "next/image";
import { CrystalHpBar, crystal } from "@/components/wiki/CrystalHpBar";

export type SelectionUnit = {
  id: string;
  active?: boolean;
  hp: number;
  name: string;
  avatar: string;
};

export const defaultUnits: SelectionUnit[] = [
  {
    id: "u0",
    active: true,
    hp: 0.82,
    name: "Aerith",
    avatar: "/wiki/hud/units/aerith-avatar.png",
  },
  {
    id: "u1",
    active: false,
    hp: 1,
    name: "Militia",
    avatar: "/wiki/hud/units/militia-avatar.png",
  },
  {
    id: "u2",
    active: false,
    hp: 1,
    name: "Artisan",
    avatar: "/wiki/hud/units/artisan-avatar.png",
  },
  {
    id: "u3",
    active: false,
    hp: 0.64,
    name: "Militia",
    avatar: "/wiki/hud/units/militia-avatar.png",
  },
];

type Props = {
  units?: SelectionUnit[];
  className?: string;
};

/** Locked: floating chips with crystal unit portraits + crystal HP. */
export function SelectionStrip({
  units = defaultUnits,
  className = "",
}: Props) {
  return (
    <div className={`flex items-end gap-2 self-start ${className}`}>
      {units.map((u) => {
        const size = u.active ? 44 : 34;
        return (
          <div
            key={u.id}
            className="flex flex-col items-center gap-1"
            style={{ width: size }}
            title={u.name}
          >
            <div
              className="relative overflow-hidden rounded-[3px]"
              style={{
                width: size,
                height: size,
                border: `1px solid ${u.active ? crystal.aetherBright : `${crystal.chrome}55`}`,
                background: `linear-gradient(160deg, #2a3a5ccc, #06080e)`,
                boxShadow: u.active
                  ? `0 0 16px ${crystal.aether}55, inset 0 0 12px ${crystal.aether}22`
                  : `0 0 8px rgba(0,0,0,0.4)`,
              }}
            >
              <Image
                src={u.avatar}
                alt={u.name}
                fill
                className="object-cover object-[center_20%]"
                sizes={`${size}px`}
                unoptimized
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: u.active
                    ? `linear-gradient(180deg, transparent 50%, ${crystal.aether}38)`
                    : "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.35))",
                }}
              />
            </div>
            <CrystalHpBar hp={u.hp} side="ally" size="chip" />
          </div>
        );
      })}
    </div>
  );
}
