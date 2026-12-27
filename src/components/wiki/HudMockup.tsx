import Image from "next/image";
import type { ReactNode } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import type { HudConcept, HudExperiment } from "@/content/wiki/hud";
import { hudPalette } from "@/content/wiki/hud";

const p = hudPalette;

type Layout = "current" | "sc2-split";

function Plate({
  className,
  children,
  lit,
  signal,
}: {
  className?: string;
  children: ReactNode;
  lit?: boolean;
  signal?: boolean;
}) {
  const border = signal ? p.accent2 : lit ? p.edge : p.edgeSoft;
  return (
    <div
      className={className}
      style={{
        background: p.plate,
        border: `1px solid ${border}`,
        boxShadow: lit
          ? `inset 0 0 0 1px ${p.aether}22, 0 0 24px ${p.aether}22`
          : undefined,
      }}
    >
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <span
      className="text-[9px] tracking-[0.14em] uppercase"
      style={{ color: p.aether }}
    >
      {children}
    </span>
  );
}

function Playfield() {
  return (
    <div
      className="absolute inset-3 opacity-35"
      style={{
        background: `radial-gradient(ellipse at 42% 36%, ${p.sapphire} 0%, transparent 55%), linear-gradient(180deg, #1a2428, #0c1214)`,
      }}
    />
  );
}

function CurrentLayout() {
  return (
    <div className="relative h-full w-full" style={{ background: p.voidBg }}>
      <Playfield />
      <Plate lit className="absolute top-3 right-3 flex items-center gap-3 px-3 py-2">
        <Label>Aether</Label>
        <span
          className="text-sm font-semibold"
          style={{ color: p.aetherBright, textShadow: `0 0 12px ${p.aether}` }}
        >
          240
        </span>
        <span className="text-xs" style={{ color: p.muted }}>
          Legion
        </span>
      </Plate>
      <Plate
        lit
        className="absolute bottom-3 left-1/2 flex h-[72px] w-[58%] -translate-x-1/2 items-center gap-3 px-3"
      >
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center text-xl"
          style={{
            background: p.sapphire,
            border: `1px solid ${p.accent2}`,
            color: p.copy,
            boxShadow: `inset 0 0 18px ${p.accent2}66`,
          }}
        >
          M
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm" style={{ color: p.copy }}>
            Militia
          </p>
          <p className="text-[11px]" style={{ color: p.muted }}>
            Infantry · ready
          </p>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden"
            style={{ background: "rgba(0,0,0,0.45)" }}
          >
            <div className="h-full w-3/4" style={{ background: p.health }} />
          </div>
        </div>
      </Plate>
      <Plate lit className="absolute right-3 bottom-3 flex h-[88px] w-[22%] flex-col p-2">
        <Label>Map</Label>
        <div
          className="mt-1 min-h-0 flex-1"
          style={{
            background: `linear-gradient(135deg, ${p.sapphire} 0%, #1a2830 100%)`,
            border: `1px solid ${p.edgeSoft}`,
          }}
        />
      </Plate>
    </div>
  );
}

function Sc2SplitLayout() {
  const tiles = [
    { label: "ATK", kind: "basic" as const },
    { label: "MOV", kind: "basic" as const },
    { label: "STP", kind: "basic" as const },
    { label: "BLD", kind: "special" as const },
    { label: "", kind: "empty" as const },
    { label: "", kind: "empty" as const },
    { label: "", kind: "empty" as const },
    { label: "", kind: "empty" as const },
    { label: "", kind: "empty" as const },
  ];
  return (
    <div className="relative h-full w-full" style={{ background: p.voidBg }}>
      <Playfield />
      <Plate lit className="absolute top-3 right-3 flex items-center gap-3 px-3 py-2">
        <Label>Aether</Label>
        <span
          className="text-sm font-semibold"
          style={{ color: p.aetherBright, textShadow: `0 0 12px ${p.aether}` }}
        >
          240
        </span>
      </Plate>
      <div className="absolute right-3 bottom-3 left-3 flex h-[96px] gap-2">
        <Plate lit className="flex w-[14%] items-center justify-center">
          <span className="text-2xl" style={{ color: p.copy }}>
            M
          </span>
        </Plate>
        <Plate lit className="flex w-[28%] flex-col justify-center px-3">
          <p className="text-sm" style={{ color: p.copy }}>
            Militia × 4
          </p>
          <p className="text-[11px]" style={{ color: p.muted }}>
            Selected
          </p>
          <div
            className="mt-2 h-1.5 w-full"
            style={{ background: "rgba(0,0,0,0.45)" }}
          >
            <div className="h-full w-4/5" style={{ background: p.health }} />
          </div>
        </Plate>
        <Plate lit className="grid w-[36%] grid-cols-3 gap-1 p-2">
          {tiles.map((t, i) => {
            const special = t.kind === "special";
            const empty = t.kind === "empty";
            return (
              <div
                key={i}
                className="flex items-center justify-center text-[9px]"
                style={{
                  background: empty
                    ? "rgba(14,20,28,0.7)"
                    : special
                      ? `${p.accent2}33`
                      : `${p.sapphire}cc`,
                  border: `1px solid ${special ? p.accent2 : p.edgeSoft}`,
                  color: empty ? "transparent" : p.aetherBright,
                }}
              >
                {t.label}
              </div>
            );
          })}
        </Plate>
        <Plate lit className="flex w-[22%] flex-col p-2">
          <Label>Map</Label>
          <div
            className="mt-1 min-h-0 flex-1"
            style={{
              background: `linear-gradient(135deg, ${p.sapphire}, #182028)`,
              border: `1px solid ${p.edgeSoft}`,
            }}
          />
        </Plate>
      </div>
    </div>
  );
}

export function HudMockup({ experiment }: { experiment: HudExperiment }) {
  const layout: Layout =
    experiment.id === "sc2-split" ? "sc2-split" : "current";

  return (
    <GlassPanel className="overflow-hidden">
      <div className="aspect-[16/10] w-full">
        {layout === "sc2-split" ? <Sc2SplitLayout /> : <CurrentLayout />}
      </div>
      <div className="flex flex-col gap-3 border-t border-[rgba(208,212,222,0.22)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg">{experiment.title}</h3>
          <WikiBadge tone="chrome">{experiment.status}</WikiBadge>
        </div>
        <p className="font-reading text-sm leading-relaxed text-white/70">
          {experiment.thesis}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 font-reading text-[10px] tracking-[0.14em] text-aether uppercase">
              Keep
            </p>
            <ul className="font-reading list-disc space-y-1 pl-4 text-sm text-white/65">
              {experiment.keep.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-reading text-[10px] tracking-[0.14em] text-aether uppercase">
              Change
            </p>
            <ul className="font-reading list-disc space-y-1 pl-4 text-sm text-white/65">
              {experiment.change.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="font-reading text-sm text-white/50">
          Risk: {experiment.risk}
        </p>
      </div>
    </GlassPanel>
  );
}

export function HudConceptCard({ concept }: { concept: HudConcept }) {
  return (
    <GlassPanel as="article" className="overflow-hidden">
      <div className="relative aspect-video w-full bg-black">
        <Image
          src={concept.src}
          alt={concept.title}
          fill
          className="object-contain"
          sizes="(min-width: 768px) 60vw, 100vw"
        />
      </div>
      <div className="flex flex-col gap-2 border-t border-[rgba(208,212,222,0.22)] p-4">
        <h3 className="text-lg">{concept.title}</h3>
        <p className="font-reading text-sm text-white/65">{concept.body}</p>
      </div>
    </GlassPanel>
  );
}
