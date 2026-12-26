import { GlassPanel } from "@/components/ui/GlassPanel";

export function StatBlock({
  stats,
}: {
  stats: { label: string; value: string }[];
}) {
  if (!stats.length) return null;
  return (
    <GlassPanel className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="font-reading text-[10px] tracking-[0.14em] text-aether uppercase">
            {s.label}
          </dt>
          <dd className="mt-1 font-reading text-sm text-white/90">{s.value}</dd>
        </div>
      ))}
    </GlassPanel>
  );
}
