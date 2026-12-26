import Link from "next/link";
import type { ReactNode } from "react";
import { DiamondMark } from "@/components/ui/DiamondMark";
import { WikiButton } from "@/components/ui/WikiButton";
import { WikiNav } from "@/components/wiki/WikiNav";

export function WikiShell({
  children,
  title,
  eyebrow,
}: {
  children: ReactNode;
  title?: string;
  eyebrow?: string;
}) {
  return (
    <div className="wiki-chrome flex min-h-dvh flex-col md:flex-row">
      <aside className="border-b border-[rgba(208,212,222,0.28)] bg-[rgba(12,14,24,0.72)] backdrop-blur-md md:w-60 md:shrink-0 md:border-r md:border-b-0">
        <div className="sticky top-0 flex flex-col gap-6 px-4 py-5 md:px-5 md:py-8">
          <div>
            <Link
              href="/wiki"
              className="inline-flex items-center gap-2 text-sm tracking-[0.14em] text-aether transition-colors hover:text-white"
            >
              <DiamondMark />
              AETHERCRAFT WIKI
            </Link>
            <p className="mt-1 pl-4 font-reading text-[10px] tracking-[0.16em] text-white/40">
              INTERNAL
            </p>
          </div>
          <WikiNav />
          <WikiButton href="/" variant="ghost" className="self-start px-4 py-1.5">
            Marketing site
          </WikiButton>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-12">
        {(eyebrow || title) && (
          <header className="mb-10 max-w-5xl">
            {eyebrow && (
              <p className="mb-3 inline-flex items-center gap-2 text-xs tracking-[0.16em] text-aether md:text-sm">
                <DiamondMark />
                {eyebrow}
              </p>
            )}
            {title && (
              <h1 className="text-3xl md:text-5xl lg:text-6xl">{title}</h1>
            )}
          </header>
        )}
        <div className="max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
