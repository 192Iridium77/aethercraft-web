import { GlassPanel } from "@/components/ui/GlassPanel";

export function ArtSlot({
  label,
  note,
  compact = false,
  frame = "16/10",
}: {
  label: string;
  note?: string;
  compact?: boolean;
  frame?: "16/10" | "21/9";
}) {
  if (compact) {
    return (
      <div
        title={label}
        className="absolute inset-0 flex items-center justify-center border border-dashed border-[rgba(208,212,222,0.28)] bg-plate px-2"
      >
        <p className="text-center font-reading text-[10px] tracking-[0.16em] text-aether uppercase">
          Art slot
        </p>
      </div>
    );
  }

  const aspect = frame === "21/9" ? "aspect-[21/9]" : "aspect-[16/10]";

  return (
    <figure className="flex flex-col gap-2">
      <GlassPanel
        dashed
        className={`relative flex ${aspect} w-full items-center justify-center overflow-hidden bg-plate px-4`}
      >
        <div className="text-center">
          <p className="font-reading text-[10px] tracking-[0.18em] text-aether uppercase">
            Art slot
          </p>
          <p className="mt-2 font-reading text-sm text-white/55">{label}</p>
        </div>
      </GlassPanel>
      {note ? (
        <figcaption className="font-reading text-xs leading-relaxed text-white/45">
          {note}
        </figcaption>
      ) : null}
    </figure>
  );
}
