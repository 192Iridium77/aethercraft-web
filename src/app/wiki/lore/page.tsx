import { GlassPanel } from "@/components/ui/GlassPanel";
import { WikiBadge } from "@/components/ui/WikiBadge";
import { WikiCard } from "@/components/ui/WikiCard";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import { lorePage } from "@/content/wiki/lore";

export const metadata = {
  title: "Lore",
  alternates: { canonical: "/wiki/lore" },
};

export default function LorePage() {
  return (
    <WikiShell title={lorePage.title} eyebrow="WIKI">
      <p className="font-reading mb-12 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
        {lorePage.lede}
      </p>
      {lorePage.sections.map((section) => (
        <section key={section.title} className="mb-14">
          {section.kicker ? (
            <p className="mb-2">
              <WikiBadge tone="violet">{section.kicker}</WikiBadge>
            </p>
          ) : null}
          <h2 className="mb-4 text-2xl md:text-4xl">{section.title}</h2>
          <Prose>
            {section.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Prose>
          {section.table ? (
            <GlassPanel className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <thead className="bg-[rgba(12,14,24,0.85)]">
                  <tr>
                    {section.table.headers.map((header) => (
                      <th
                        key={header}
                        className="px-3 py-2 font-reading text-[10px] tracking-[0.14em] text-aether uppercase"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr
                      key={row.join("|")}
                      className="border-t border-[rgba(208,212,222,0.18)]"
                    >
                      {row.map((cell) => (
                        <td
                          key={cell}
                          className="font-reading px-3 py-3 align-top text-sm leading-relaxed text-white/75"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassPanel>
          ) : null}
          {section.links ? (
            <ul className="mt-6 flex flex-col gap-3">
              {section.links.map((link) => (
                <li key={link.href}>
                  <WikiCard href={link.href} className="p-4">
                    <h3 className="text-lg text-aether">{link.label}</h3>
                    <p className="font-reading mt-1 text-sm leading-relaxed text-white/65">
                      {link.note}
                    </p>
                  </WikiCard>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </WikiShell>
  );
}
