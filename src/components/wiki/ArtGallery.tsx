import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
};

const frameClass: Record<"16/10" | "16/9" | "1/1" | "21/9", string> = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
};

const columnClass: Record<2 | 3 | 4, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 md:grid-cols-4",
};

const sizesFor: Record<2 | 3 | 4, string> = {
  2: "(min-width: 768px) 40vw, 100vw",
  3: "(min-width: 768px) 28vw, 100vw",
  4: "(min-width: 768px) 20vw, (min-width: 640px) 45vw, 100vw",
};

export function ArtGallery({
  items,
  columns = 2,
  frame = "16/10",
  fit = "cover",
}: {
  items: GalleryItem[];
  columns?: 2 | 3 | 4;
  frame?: "16/10" | "16/9" | "1/1" | "21/9";
  fit?: "cover" | "contain";
}) {
  if (!items.length) return null;
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";
  return (
    <div className={`grid grid-cols-1 gap-4 ${columnClass[columns]}`}>
      {items.map((item) => (
        <figure key={item.src} className="flex flex-col gap-2">
          <GlassPanel
            diamonds={false}
            className={`relative ${frameClass[frame]} w-full overflow-hidden bg-plate`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className={fitClass}
              sizes={sizesFor[columns]}
              loading="lazy"
            />
          </GlassPanel>
          {item.caption && (
            <figcaption className="font-reading text-xs text-white/50">
              {item.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
