import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import {
  cursorAttempts,
  cursorGlyphSrc,
  cursorGlyphs,
  cursorSetLocked,
  hudPalette,
  type CursorAttempt,
  type CursorGlyph,
} from "@/content/wiki/hud";

const p = hudPalette;

const terrain =
  "linear-gradient(90deg, #2f7a3c 0%, #8a6230 52%, #d25828 100%)";

function popoverAlign(index: number, count: number) {
  if (index === 0) return "left-0";
  if (index === count - 1) return "right-0";
  return "left-1/2 -translate-x-1/2";
}

function CursorFrame({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  return (
    <div
      className="relative aspect-square w-full"
      style={{
        background: p.plate,
        border: `1px solid ${p.edgeSoft}`,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        sizes={sizes}
        className="object-contain"
      />
    </div>
  );
}

function ScaleCursor({
  src,
  label,
  pixels,
  index,
  count,
}: {
  src: string;
  label: string;
  pixels: 32 | 48;
  index: number;
  count: number;
}) {
  const box = pixels === 32 ? "h-8 w-8" : "h-12 w-12";
  return (
    <button
      type="button"
      className="group/cursor relative inline-flex shrink-0 border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2"
      style={{ outlineColor: p.aether }}
      aria-label={`${label}, ${pixels} pixels`}
    >
      <span className={`relative block ${box}`}>
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          sizes={`${pixels}px`}
          className="object-contain"
        />
      </span>
      <span
        className={`pointer-events-none absolute bottom-[calc(100%+0.4rem)] z-20 hidden h-28 w-28 border p-1 group-hover/cursor:block group-focus-visible/cursor:block ${popoverAlign(index, count)}`}
        style={{ background: p.voidBg, borderColor: p.edgeSoft }}
      >
        <span className="relative block h-full w-full">
          <Image
            src={src}
            alt=""
            fill
            unoptimized
            sizes="112px"
            className="object-contain"
          />
        </span>
      </span>
    </button>
  );
}

function ScaleRow({
  attempt,
  pixels,
  ground,
}: {
  attempt: CursorAttempt;
  pixels: 32 | 48;
  ground: "void" | "terrain";
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <p className="font-reading w-36 shrink-0 text-xs text-white/55">
        {pixels}px on {ground === "void" ? "void" : "grass / lava"}
      </p>
      <div
        className="flex w-full flex-wrap items-center gap-3 px-3 py-2 sm:min-w-0 sm:flex-1"
        style={{
          background: ground === "void" ? p.plateSolid : terrain,
          border: `1px solid ${p.edgeSoft}`,
        }}
      >
        {cursorGlyphs.map((glyph, index) => (
          <ScaleCursor
            key={glyph.id}
            src={cursorGlyphSrc(attempt, glyph.file)}
            label={`${attempt.label} ${glyph.label}`}
            pixels={pixels}
            index={index}
            count={cursorGlyphs.length}
          />
        ))}
      </div>
    </div>
  );
}

function GlyphCell({
  attempt,
  glyph,
}: {
  attempt: CursorAttempt;
  glyph: CursorGlyph;
}) {
  const src = cursorGlyphSrc(attempt, glyph.file);
  return (
    <figure className="min-w-0">
      <CursorFrame
        src={src}
        alt={`${attempt.label} ${glyph.label} cursor`}
        sizes="(min-width: 768px) 11rem, 42vw"
      />
      <figcaption className="font-reading mt-2 text-center text-xs text-white/60">
        {glyph.label}
      </figcaption>
    </figure>
  );
}

function attemptHeading(attempt: CursorAttempt) {
  const name = `${attempt.label} — ${attempt.title}`;
  if (attempt.status === "locked") return `Locked · ${name}`;
  if (attempt.status === "archived") return `Archived · ${name}`;
  return `${attempt.label} · ${attempt.title}`;
}

function LockSlot() {
  const lock = cursorSetLocked;
  const attempt = cursorAttempts.find((item) => item.id === lock.attemptId);
  return (
    <GlassPanel as="article" className="overflow-hidden">
      <div
        className="flex aspect-video w-full flex-col items-center justify-center gap-4"
        style={{ background: p.voidBg }}
      >
        {lock.status === "locked" && attempt ? (
          <div className="relative h-28 w-28">
            <Image
              src={cursorGlyphSrc(attempt, "pointer.png")}
              alt={`${lock.title} pointer`}
              fill
              unoptimized
              sizes="112px"
              className="object-contain"
            />
          </div>
        ) : (
          <>
            <div
              className="h-24 w-24"
              style={{
                background: p.plate,
                border: `1px dashed ${p.edge}`,
              }}
              aria-hidden
            />
            <p className="font-reading text-sm" style={{ color: p.muted }}>
              No cursor set in this slot
            </p>
          </>
        )}
      </div>
      <div className="flex flex-col gap-2 border-t border-[rgba(208,212,222,0.22)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg">{lock.title}</h3>
          <WikiBadge tone={lock.status === "locked" ? "aether" : "chrome"}>
            {lock.status}
          </WikiBadge>
        </div>
        <p className="font-reading text-sm text-white/65">{lock.body}</p>
      </div>
    </GlassPanel>
  );
}

function AttemptCard({ attempt }: { attempt: CursorAttempt }) {
  return (
    <GlassPanel as="article" className="overflow-hidden">
      <div className="flex flex-col gap-2 border-b border-[rgba(208,212,222,0.22)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg">{attemptHeading(attempt)}</h3>
          <WikiBadge tone={attempt.status === "locked" ? "aether" : "chrome"}>
            {attempt.status}
          </WikiBadge>
        </div>
        <p className="font-reading text-sm text-white/65">{attempt.rationale}</p>
      </div>
      <div className="px-4 py-4" style={{ background: p.voidBg }}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {cursorGlyphs.map((glyph) => (
            <li key={glyph.id}>
              <GlyphCell attempt={attempt} glyph={glyph} />
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-2">
          <ScaleRow attempt={attempt} pixels={48} ground="void" />
          <ScaleRow attempt={attempt} pixels={32} ground="void" />
          <ScaleRow attempt={attempt} pixels={48} ground="terrain" />
          <ScaleRow attempt={attempt} pixels={32} ground="terrain" />
        </div>
      </div>
      <div className="border-t border-[rgba(208,212,222,0.22)] p-4">
        <p className="font-reading mb-3 text-xs text-white/50">Overview sheet</p>
        <Image
          src={attempt.sheet}
          alt={`${attempt.label} overview sheet, ${attempt.title}`}
          width={1400}
          height={920}
          sizes="(min-width: 768px) 56rem, 100vw"
          className="h-auto w-full border border-[rgba(208,212,222,0.28)]"
        />
      </div>
    </GlassPanel>
  );
}

export function CursorAttempts() {
  return (
    <div className="flex flex-col gap-6">
      <LockSlot />
      {cursorAttempts.map((attempt) => (
        <AttemptCard key={attempt.id} attempt={attempt} />
      ))}
    </div>
  );
}
