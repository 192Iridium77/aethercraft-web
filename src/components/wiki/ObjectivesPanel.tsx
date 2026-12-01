"use client";

const p = {
  aether: "#1eb6d4",
  aetherBright: "#d4f4fa",
  violet: "#7a6ab0",
  copy: "#e8ecf4",
  muted: "rgba(186, 190, 214, 0.72)",
} as const;

type Props = {
  className?: string;
};

function BrandMark() {
  return (
    <span
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border"
      style={{
        borderColor: `${p.aether}88`,
        boxShadow: `0 0 12px ${p.aether}55`,
        color: p.aetherBright,
      }}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1" />
        <path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" strokeWidth="1" />
        <circle cx="8" cy="8" r="1.4" fill="currentColor" />
      </svg>
    </span>
  );
}

/** Locked: sigil stack objectives. */
export function ObjectivesPanel({ className = "" }: Props) {
  return (
    <div className={`max-w-[240px] ${className}`}>
      <div className="mb-3 flex items-center gap-2.5">
        <BrandMark />
        <p
          className="font-sans text-[11px] tracking-[0.28em]"
          style={{ color: p.copy }}
        >
          AETHERCRAFT
        </p>
      </div>
      <div className="relative pl-4">
        <div
          className="absolute top-1 bottom-1 left-[5px] w-px"
          style={{
            background: `linear-gradient(180deg, ${p.aetherBright}, ${p.aether}55, transparent)`,
            boxShadow: `0 0 6px ${p.aether}`,
          }}
        />
        <div className="space-y-3 text-[11px]">
          <div className="relative">
            <span
              className="absolute top-1 -left-4 h-2 w-2 rotate-45"
              style={{
                background: p.aetherBright,
                boxShadow: `0 0 8px ${p.aether}`,
              }}
            />
            <p style={{ color: p.aether }}>Main Objective</p>
            <p className="mt-0.5" style={{ color: p.copy }}>
              Secure the Aether Wells (2/3)
            </p>
            <div className="mt-1.5 flex gap-1">
              {[1, 1, 0].map((on, i) => (
                <span
                  key={i}
                  className="h-1 w-4 rounded-full"
                  style={{
                    background: on ? p.aether : "rgba(0,0,0,0.45)",
                    boxShadow: on ? `0 0 6px ${p.aether}` : undefined,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="relative">
            <span
              className="absolute top-1 -left-4 h-2 w-2 rotate-45"
              style={{
                border: `1px solid ${p.violet}`,
                boxShadow: `0 0 6px ${p.violet}66`,
              }}
            />
            <p style={{ color: p.muted }}>Optional</p>
            <p className="mt-0.5" style={{ color: p.muted }}>
              Destroy the Void Spire
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
