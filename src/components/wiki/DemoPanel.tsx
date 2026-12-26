import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import type { DemoEntry } from "@/content/wiki/demos";

export function DemoPanel({ entry }: { entry: DemoEntry }) {
  const clips = entry.clips ?? [];
  return (
    <GlassPanel
      as="article"
      className={`flex flex-col overflow-hidden ${
        clips.length > 1 ? "md:col-span-2" : ""
      }`}
    >
      {clips.length > 0 ? (
        <div className="flex flex-col gap-4 p-3">
          {clips.map((clip) => (
            <figure key={clip.src}>
              <video
                className="aspect-video w-full bg-black"
                controls
                playsInline
                preload="metadata"
                poster={clip.poster}
                title={clip.title}
              >
                <source src={clip.src} type="video/mp4" />
              </video>
              {clip.caption ? (
                <figcaption className="font-reading mt-2 text-xs leading-relaxed text-white/50">
                  {clip.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : (
        <div className="relative aspect-video w-full bg-plate">
          {entry.mediaSrc ? (
            <Image
              src={entry.mediaSrc}
              alt={entry.mediaAlt ?? entry.title}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center border border-dashed border-[rgba(208,212,222,0.22)]">
              <p className="font-reading text-[10px] tracking-[0.18em] text-white/35 uppercase">
                {entry.status} slot
              </p>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <h3 className="text-base md:text-lg">{entry.title}</h3>
          <WikiBadge tone="chrome">{entry.status}</WikiBadge>
        </div>
        <p className="font-reading text-sm leading-relaxed text-white/70">
          {entry.body}
        </p>
      </div>
    </GlassPanel>
  );
}
