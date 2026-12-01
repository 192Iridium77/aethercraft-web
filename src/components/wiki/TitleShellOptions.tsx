"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { hudPalette } from "@/content/wiki/hud";

const p = hudPalette;

export type TitleShellOption = {
  id: string;
  title: string;
  thesis: string;
};

export const titleShellOptions: TitleShellOption[] = [
  {
    id: "crest-float",
    title: "Crest float",
    thesis:
      "Brand owns the upper third. Menu hangs tight under the crest. Playfield reads through — classic RTS opener.",
  },
  {
    id: "horizon-dock",
    title: "Horizon dock",
    thesis:
      "Crest sits mid-frame over the mist. Campaign and Quit live in one chrome dock on the lower horizon — same instrument language as the match HUD.",
  },
  {
    id: "sigil-rail",
    title: "Sigil rail",
    thesis:
      "Left rail: diamond sigil, wordmark, then the two actions stacked. Right two-thirds stay pure land — cinematic, not menu-first.",
  },
];

function MistPlayfield() {
  return (
    <>
      <Image
        src="/wiki/hud/playfield-mist-isles.jpg"
        alt=""
        fill
        className="object-cover object-[center_42%]"
        sizes="100vw"
        unoptimized
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 38%, transparent 28%, rgba(8,10,16,0.55) 72%, rgba(8,10,16,0.88) 100%)",
        }}
      />
    </>
  );
}

function CrestMark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const box =
    size === "lg"
      ? "h-28 w-56 md:h-36 md:w-72"
      : size === "sm"
        ? "h-16 w-32 md:h-20 md:w-40"
        : "h-24 w-48 md:h-28 md:w-56";
  return (
    <div className={`relative ${box}`}>
      <Image
        src="/AetherCraft/BigLogo.png"
        alt="AetherCraft"
        fill
        className="object-contain drop-shadow-[0_0_28px_rgba(30,182,212,0.35)]"
        sizes="320px"
        unoptimized
      />
    </div>
  );
}

function CrystalButton({
  label,
  wide,
}: {
  label: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative grid place-items-center ${
        wide ? "w-[11.5rem] md:w-[13rem]" : "w-[9.5rem] md:w-[11rem]"
      }`}
    >
      <img
        src="/AetherCraft/button.webp"
        alt=""
        width={1584}
        height={672}
        className="col-start-1 row-start-1 h-auto w-full"
      />
      <span className="col-start-1 row-start-1 translate-y-[0.15em] font-sans text-[11px] font-semibold tracking-[0.18em] text-white md:text-xs">
        {label}
      </span>
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden border border-accent/30 bg-black">
      <div
        className="relative aspect-video w-full overflow-hidden"
        style={{ background: p.voidBg, color: p.copy }}
      >
        <MistPlayfield />
        {children}
      </div>
    </div>
  );
}

function CrestFloat() {
  return (
    <Frame>
      <div className="absolute inset-0 flex flex-col items-center pt-[9%] md:pt-[11%]">
        <CrestMark size="lg" />
        <div className="mt-5 flex flex-col items-center gap-2.5 md:mt-7 md:gap-3">
          <CrystalButton label="Campaign" wide />
          <CrystalButton label="Quit" />
        </div>
      </div>
    </Frame>
  );
}

function HorizonDock() {
  return (
    <Frame>
      <div className="absolute inset-x-0 top-[18%] flex justify-center md:top-[20%]">
        <CrestMark size="md" />
      </div>
      <div className="absolute inset-x-0 bottom-[7%] flex justify-center px-6 md:bottom-[9%]">
        <div
          className="flex w-full max-w-xl items-center justify-center gap-6 px-6 py-3 md:gap-10 md:px-10 md:py-3.5"
          style={{
            background: p.plate,
            border: `1px solid ${p.edgeSoft}`,
            boxShadow: `inset 0 0 0 1px ${p.chrome}14, 0 0 40px rgba(0,0,0,0.45)`,
          }}
        >
          <CrystalButton label="Campaign" wide />
          <div
            className="hidden h-8 w-px md:block"
            style={{ background: `${p.chrome}33` }}
          />
          <CrystalButton label="Quit" />
        </div>
      </div>
    </Frame>
  );
}

function SigilRail() {
  return (
    <Frame>
      <div className="absolute inset-y-0 left-0 flex w-[42%] max-w-sm flex-col justify-center gap-5 px-6 md:w-[38%] md:gap-6 md:px-10">
        <div
          className="absolute inset-y-0 left-0 w-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,10,16,0.82) 0%, rgba(8,10,16,0.45) 70%, transparent 100%)",
          }}
        />
        <div className="relative flex flex-col gap-5 md:gap-6">
          <div
            className="h-10 w-10 rotate-45 border md:h-12 md:w-12"
            style={{
              borderColor: p.aether,
              background: `linear-gradient(135deg, ${p.aether}33, transparent 60%)`,
              boxShadow: `0 0 24px ${p.aether}44`,
            }}
          />
          <CrestMark size="sm" />
          <div className="mt-1 flex flex-col items-start gap-2.5">
            <CrystalButton label="Campaign" wide />
            <CrystalButton label="Quit" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

const shells: Record<string, () => ReactNode> = {
  "crest-float": CrestFloat,
  "horizon-dock": HorizonDock,
  "sigil-rail": SigilRail,
};

export function TitleShellOptions() {
  return (
    <div className="flex flex-col gap-10">
      {titleShellOptions.map((option) => {
        const Shell = shells[option.id];
        return (
          <article key={option.id} className="flex flex-col gap-3">
            <div>
              <h3 className="text-xl text-white md:text-2xl">{option.title}</h3>
              <p className="font-reading mt-1 max-w-2xl text-sm text-white/60">
                {option.thesis}
              </p>
            </div>
            <Shell />
          </article>
        );
      })}
    </div>
  );
}
