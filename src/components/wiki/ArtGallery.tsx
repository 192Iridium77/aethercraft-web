import Image from "next/image";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
};

export function ArtGallery({
  items,
  columns = 2,
  frame = "16/10",
  fit = "cover",
}: {
  items: GalleryItem[];
  columns?: 2 | 3;
  frame?: "16/10" | "16/9";
  fit?: "cover" | "contain";
}) {
  if (!items.length) return null;
  const grid =
    columns === 3
      ? "md:grid-cols-3"
      : "md:grid-cols-2";
  const frameClass = frame === "16/9" ? "aspect-video" : "aspect-[16/10]";
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";
  return (
    <div className={`grid grid-cols-1 gap-4 ${grid}`}>
      {items.map((item) => (
        <figure key={item.src} className="flex flex-col gap-2">
          <div className={`relative ${frameClass} w-full overflow-hidden bg-black/40`}>
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className={fitClass}
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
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
