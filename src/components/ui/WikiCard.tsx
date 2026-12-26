import Link from "next/link";
import type { ReactNode } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function WikiCard({
  children,
  href,
  className = "",
  lit = false,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  lit?: boolean;
}) {
  const panel = (
    <GlassPanel
      lit={lit}
      className={`h-full p-5 transition-[border-color,box-shadow] hover:border-[rgba(30,182,212,0.55)] ${className}`.trim()}
    >
      {children}
    </GlassPanel>
  );

  if (!href) return panel;

  return (
    <Link href={href} className="block h-full">
      {panel}
    </Link>
  );
}
