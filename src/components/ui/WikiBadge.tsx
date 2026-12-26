import type { ReactNode } from "react";

export function WikiBadge({
  children,
  tone = "aether",
  className = "",
}: {
  children: ReactNode;
  tone?: "aether" | "violet" | "chrome";
  className?: string;
}) {
  const toneClass =
    tone === "violet"
      ? "wiki-badge-violet"
      : tone === "chrome"
        ? "wiki-badge-chrome"
        : "wiki-badge-aether";

  return (
    <span className={`wiki-badge ${toneClass} ${className}`.trim()}>
      {children}
    </span>
  );
}
