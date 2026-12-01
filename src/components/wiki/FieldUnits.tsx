"use client";

import Image from "next/image";
import { CrystalHpBar, crystal } from "@/components/wiki/CrystalHpBar";

export type FieldUnit = {
  id: string;
  src: string;
  /** percent from left of playfield */
  x: number;
  /** percent from top of playfield */
  y: number;
  /** sprite height in px at desktop */
  height: number;
  hp: number;
  selected?: boolean;
  enemy?: boolean;
  label?: string;
};

export const demoFieldUnits: FieldUnit[] = [
  {
    id: "f0",
    src: "/wiki/hud/units/militia-field.png",
    x: 41,
    y: 49,
    height: 22,
    hp: 0.82,
    selected: true,
    label: "Militia",
  },
  {
    id: "f1",
    src: "/wiki/hud/units/artisan-field.png",
    x: 48,
    y: 53,
    height: 20,
    hp: 1,
    selected: true,
    label: "Artisan",
  },
  {
    id: "f2",
    src: "/wiki/hud/units/militia-field.png",
    x: 35,
    y: 55,
    height: 20,
    hp: 0.64,
    selected: true,
    label: "Militia",
  },
  {
    id: "f3",
    src: "/wiki/hud/units/mauler-field.png",
    x: 63,
    y: 45,
    height: 24,
    hp: 0.9,
    enemy: true,
    label: "Mauler",
  },
];

function SelectionCircle({ enemy }: { enemy?: boolean }) {
  const stroke = enemy ? crystal.violetBright : crystal.aetherBright;
  const fill = enemy ? `${crystal.violet}33` : `${crystal.aether}33`;
  const glow = enemy ? crystal.violet : crystal.aether;
  return (
    <svg
      viewBox="0 0 64 24"
      className="pointer-events-none absolute bottom-[4%] left-1/2 w-[118%] -translate-x-1/2"
      aria-hidden
    >
      <ellipse
        cx="32"
        cy="12"
        rx="28"
        ry="8"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
        opacity="0.95"
        style={{ filter: `drop-shadow(0 0 5px ${glow})` }}
      />
      <ellipse
        cx="32"
        cy="12"
        rx="21"
        ry="5.2"
        fill="none"
        stroke={stroke}
        strokeWidth="0.65"
        opacity="0.5"
      />
      {/* Diamond ticks at ellipse poles — matches crystal chrome */}
      {[
        [32, 4],
        [32, 20],
        [6, 12],
        [58, 12],
      ].map(([cx, cy], i) => (
        <rect
          key={i}
          x={cx - 1.1}
          y={cy - 1.1}
          width="2.2"
          height="2.2"
          fill={stroke}
          transform={`rotate(45 ${cx} ${cy})`}
          opacity="0.9"
        />
      ))}
    </svg>
  );
}

type Props = {
  units?: FieldUnit[];
  className?: string;
};

/** Playfield units — crystal HP bars + selection circles. */
export function FieldUnits({ units = demoFieldUnits, className = "" }: Props) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    >
      {units.map((u) => (
        <div
          key={u.id}
          className="absolute"
          style={{
            left: `${u.x}%`,
            top: `${u.y}%`,
            height: u.height,
            transform: "translate(-50%, -88%)",
            zIndex: Math.round(u.y),
          }}
        >
          <div className="relative h-full w-auto" style={{ aspectRatio: "0.58" }}>
            {u.selected && <SelectionCircle enemy={u.enemy} />}
            <Image
              src={u.src}
              alt=""
              width={140}
              height={u.height}
              className="relative h-full w-auto object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
              unoptimized
              priority
            />
            <div className="pointer-events-none absolute top-0 left-1/2 w-[78%] -translate-x-1/2 -translate-y-[160%]">
              <CrystalHpBar
                hp={u.hp}
                side={u.enemy ? "enemy" : "ally"}
                size="world"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
