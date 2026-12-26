import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { AetherGauge } from "@/components/wiki/AetherGauge";
import { CommandSeals } from "@/components/wiki/CommandSeals";
import { FieldUnits } from "@/components/wiki/FieldUnits";
import { LensMinimap } from "@/components/wiki/LensMinimap";
import { ObjectivesPanel } from "@/components/wiki/ObjectivesPanel";
import { SelectionPortrait } from "@/components/wiki/SelectionPortrait";
import { SelectionStrip } from "@/components/wiki/SelectionStrip";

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

export type PlayfieldOption = {
  id: string;
  src: string;
  label: string;
  note: string;
};

/** Floating-island playfields matched to the layout reference (mist / void / cyan). */
export const playfieldOptions: PlayfieldOption[] = [
  {
    id: "mist-isles",
    src: "/wiki/hud/playfield-mist-isles.jpg",
    label: "Mist Isles",
    note: "Primary landmass + mist sea — closest to layout ref",
  },
  {
    id: "crystal-arch",
    src: "/wiki/hud/playfield-crystal-arch.jpg",
    label: "Crystal Arch",
    note: "Jagged shelves + cyan crystal outcrops",
  },
  {
    id: "void-plateau",
    src: "/wiki/hud/playfield-void-plateau.jpg",
    label: "Void Plateau",
    note: "Broad play plateau over cloud abyss",
  },
  {
    id: "coast-legacy",
    src: "/wiki/hud/iso-playfield.jpg",
    label: "Coast (legacy)",
    note: "Earlier grassy coastal generate",
  },
];

export const defaultPlayfieldId = "void-plateau";

/** Generated empty isometric playfield — for HUD transparency checks. */
function IsoMapBackdrop({ src }: { src: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <Image
        src={src}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
        unoptimized
        priority
      />
      {/* Soft edge darken so chrome/HUD stay readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 35%, rgba(8,12,16,0.45) 100%)",
        }}
      />
    </div>
  );
}

type HudPrototypeProps = {
  playfieldSrc?: string;
};

/** HTML/CSS HUD prototype — consciousness layout, Split crystal materials. */
export function HudPrototype({
  playfieldSrc = playfieldOptions.find((o) => o.id === defaultPlayfieldId)!.src,
}: HudPrototypeProps) {
  return (
    <GlassPanel lit className="overflow-hidden bg-black">
      <div
        className="relative aspect-video w-full overflow-hidden font-reading"
        style={{ background: p.void, color: p.copy }}
      >
        {/* Plain isometric RTS terrain — for HUD transparency checks */}
        <IsoMapBackdrop src={playfieldSrc} />

        {/* Demo units on the playfield — HP bars + selection circles */}
        <FieldUnits />

        {/* Objectives — top left (locked sigil stack) */}
        <div className="absolute top-4 left-5">
          <ObjectivesPanel />
        </div>

        {/* Aether stockpile — locked SVG liquid */}
        <div className="absolute top-2 right-3 md:right-5">
          <AetherGauge size={118} />
        </div>

        {/*
          Bottom: selection squares above portrait (left) · vitals · commands · minimap (right)
        */}
        <div className="absolute right-4 bottom-4 left-4 grid grid-cols-[1fr_auto_1fr] items-end gap-3 md:gap-4">
          {/* Left corner: multi-select above portrait + vitals */}
          <div className="flex min-w-0 max-w-[300px] flex-col gap-4 justify-self-start md:max-w-[340px]">
            <SelectionStrip />
            <SelectionPortrait />
          </div>

          {/* Diamond commands — centered */}
          <div className="justify-self-center">
            <CommandSeals />
          </div>

          {/* Minimap — right (locked convex glass) */}
          <div className="justify-self-end">
            <LensMinimap size={128} className="!w-[108px] md:!w-[128px]" />
          </div>
        </div>
      </div>

      <div className="border-t border-[rgba(208,212,222,0.22)] px-4 py-3">
        <p className="font-reading text-sm text-white/65">
          Selection chips with unit avatars · field units show HP bars and
          selection circles · commands center · lens minimap right.
        </p>
      </div>
    </GlassPanel>
  );
}

export function HudLayoutRef() {
  return (
    <GlassPanel className="overflow-hidden">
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
      <p className="font-reading border-t border-[rgba(208,212,222,0.22)] px-4 py-3 text-sm text-white/55">
        Layout reference for silhouette only.
      </p>
    </GlassPanel>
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
        <GlassPanel as="li" key={part.id} className="flex flex-col overflow-hidden">
          <div className="relative flex aspect-[4/3] items-center justify-center bg-plate p-3">
            <Image
              src={part.src}
              alt={part.label}
              width={part.w}
              height={part.h}
              className="max-h-full max-w-full object-contain"
              unoptimized
            />
          </div>
          <div className="border-t border-[rgba(208,212,222,0.22)] p-3">
            <h3 className="text-sm md:text-base">{part.label}</h3>
            <p className="font-reading mt-1 text-xs text-white/55">{part.note}</p>
          </div>
        </GlassPanel>
      ))}
    </ul>
  );
}
