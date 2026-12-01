/** Crop-matched command glyphs — silhouettes from /wiki/hud/refs/commands.png. */

export type CommandIconKind = "atk" | "mov" | "bld" | "cor" | "rec" | "upg";

type IconProps = {
  kind: CommandIconKind;
  className?: string;
};

/** Shared stroke language: soft round caps, slightly thick for glow readability. */
const common = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function CommandIcon({ kind, className = "h-[46%] w-[46%]" }: IconProps) {
  switch (kind) {
    case "atk":
      // Crosshair reticle — circle broken by cardinal ticks (crop Attack)
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="5.2" {...common} strokeDasharray="6.2 2.4" />
          <path d="M12 3.2v3.4M12 17.4v3.4M3.2 12h3.4M17.4 12h3.4" {...common} />
          <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mov":
      // Upward delta cursor — filled chevron (crop Move)
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            d="M12 4.2 L19.2 18.2 L12 14.6 L4.8 18.2 Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinejoin="round"
            opacity="0.95"
          />
        </svg>
      );
    case "bld":
      // Slanted hammer silhouette (crop Build)
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <g transform="rotate(-38 12 12)">
            <rect
              x="8.2"
              y="4.4"
              width="7.6"
              height="5.2"
              rx="0.9"
              fill="currentColor"
              stroke="none"
            />
            <rect
              x="10.7"
              y="9.2"
              width="2.6"
              height="10.2"
              rx="0.7"
              fill="currentColor"
              stroke="none"
            />
            {/* claw / peen accent */}
            <path
              d="M8.4 6.2 H6.6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        </svg>
      );
    case "cor":
      // Organic vortex spiral (crop Corrupt)
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            d="M12 4.5
               C16.8 4.5 19.5 8.2 19.2 12.2
               C18.9 16.6 15.4 19.4 11.4 19.1
               C8.2 18.8 6.1 16.4 6.4 13.4
               C6.7 10.8 8.8 9.4 11.2 9.6
               C13.2 9.8 14.4 11.2 14.2 12.8
               C14 14.2 13 15 11.8 14.9"
            {...common}
            strokeWidth="1.85"
          />
          <path
            d="M7.2 7.4 C5.6 9.2 5.2 11.8 6.1 14.1"
            {...common}
            strokeWidth="1.4"
            opacity="0.75"
          />
          <circle cx="11.2" cy="13.2" r="1.05" fill="currentColor" stroke="none" />
        </svg>
      );
    case "rec":
      // Thick energy ring / portal (crop Recall)
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="6.4" {...common} strokeWidth="2.6" />
          <circle
            cx="12"
            cy="12"
            r="6.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.35"
            strokeDasharray="2.2 3.4"
          />
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" opacity="0.35" />
        </svg>
      );
    case "upg":
      // Stacked upward chevrons (crop Upgrade — two bold, one faint tip)
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M7.2 18.2 L12 12.8 L16.8 18.2" {...common} strokeWidth="2" />
          <path d="M7.2 13.4 L12 8 L16.8 13.4" {...common} strokeWidth="2" />
          <path
            d="M8.4 8.6 L12 4.8 L15.6 8.6"
            {...common}
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>
      );
  }
}
