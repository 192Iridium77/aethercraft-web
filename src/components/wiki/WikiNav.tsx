"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DiamondMark } from "@/components/ui/DiamondMark";

const nav = [
  { href: "/wiki", label: "Home" },
  { href: "/wiki/races", label: "Races" },
  { href: "/wiki/units", label: "Units" },
  { href: "/wiki/heroes", label: "Heroes" },
  { href: "/wiki/buildings", label: "Buildings" },
  { href: "/wiki/lore", label: "Lore" },
  { href: "/wiki/interface", label: "Interface" },
  { href: "/wiki/maps", label: "Maps" },
  { href: "/wiki/demos", label: "Demos" },
];

function isActive(pathname: string, href: string) {
  if (href === "/wiki") return pathname === "/wiki";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function WikiNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-2 md:flex-col md:gap-1.5">
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-sm transition-colors ${
              active
                ? "bg-[rgba(30,182,212,0.12)] text-aether"
                : "text-white/70 hover:text-white"
            }`}
          >
            <DiamondMark tone={active ? "aether" : "chrome"} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
