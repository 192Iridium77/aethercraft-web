import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.aethercraft.online";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    {
      url: `${base}/blog/building`,
      lastModified: "2026-12-20",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/blog/aether`,
      lastModified: "2026-12-15",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/blog/blackened-cracks`,
      lastModified: "2026-12-15",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/blog/drawing-aggro`,
      lastModified: "2026-12-15",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/blog/mauler`,
      lastModified: "2026-10-25",
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/hollowborn-arcanist`,
      lastModified: "2026-10-26",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
