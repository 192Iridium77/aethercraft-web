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
        className="absolute inset-0 flex items-center justify-center border border-dashed border-white/20 bg-[#0a1012] px-2"
      >
        <p className="text-center text-[10px] tracking-[0.16em] text-accent uppercase">
          Art slot
        </p>
      </div>
    );
  }

  const aspect = frame === "21/9" ? "aspect-[21/9]" : "aspect-[16/10]";

  return (
    <figure className="flex flex-col gap-2">
      <div
        className={`relative flex ${aspect} w-full items-center justify-center overflow-hidden border border-dashed border-white/20 bg-[#0a1012] px-4`}
      >
        <div className="text-center">
          <p className="text-[10px] tracking-[0.18em] text-accent uppercase">
            Art slot
          </p>
          <p className="mt-2 font-reading text-sm text-white/55">{label}</p>
        </div>
      </div>
      {note ? (
        <figcaption className="font-reading text-xs leading-relaxed text-white/45">
          {note}
        </figcaption>
      ) : null}
    </figure>
  );
}
