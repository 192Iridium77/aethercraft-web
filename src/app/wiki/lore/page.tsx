import Link from "next/link";
import { Prose } from "@/components/wiki/Prose";
import { WikiShell } from "@/components/wiki/WikiShell";
import { lorePage } from "@/content/wiki/lore";

export const metadata = { title: "Lore" };

export default function LorePage() {
  return (
    <WikiShell title={lorePage.title} eyebrow="WIKI">
      <p className="font-reading mb-12 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
        {lorePage.lede}
      </p>
      {lorePage.sections.map((section) => (
        <section key={section.title} className="mb-14">
          {section.kicker ? (
            <p className="mb-2 text-[10px] tracking-[0.18em] text-accent uppercase">
              {section.kicker}
            </p>
          ) : null}
          <h2 className="mb-4 text-2xl md:text-4xl">{section.title}</h2>
          <Prose>
            {section.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Prose>
          {section.table ? (
            <div className="mt-6 overflow-x-auto border border-white/10">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <thead className="bg-black/30">
                  <tr>
                    {section.table.headers.map((header) => (
                      <th
                        key={header}
                        className="px-3 py-2 text-[10px] tracking-wide text-accent uppercase"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row.join("|")} className="border-t border-white/10">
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
            </div>
          ) : null}
          {section.links ? (
            <ul className="mt-6 flex flex-col gap-3">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block border border-white/10 bg-black/20 p-4 transition-colors hover:border-accent/40"
                  >
                    <h3 className="text-lg text-accent">{link.label}</h3>
                    <p className="font-reading mt-1 text-sm leading-relaxed text-white/65">
                      {link.note}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </WikiShell>
  );
}
