import { ArtGallery } from "@/components/wiki/ArtGallery";
import type { LeonardoGallerySection } from "@/content/wiki/leonardo";

export function LeonardoGalleries({
  sections,
}: {
  sections: LeonardoGallerySection[];
}) {
  if (!sections.length) return null;
  return (
    <div className="flex flex-col gap-14">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-8">
          <h3 className="mb-2 text-xl md:text-2xl">{section.title}</h3>
          <p className="mb-6 max-w-2xl font-reading text-sm leading-relaxed text-white/60">
            {section.note}
          </p>
          <ArtGallery
            items={section.items}
            columns={section.columns ?? 2}
            frame={section.frame ?? "16/10"}
            fit={section.fit ?? "cover"}
          />
        </section>
      ))}
    </div>
  );
}
