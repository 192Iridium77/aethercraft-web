import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

const title = "Building — AetherCraft";
const description =
  "An Artisan can raise a Barracks. I recorded the build tray, the blue grid on the paving, and the hall coming up.";
const path = "/blog/building";
const published = "2026-12-20";
const poster = "/blog/building.jpg";
const ogImage = "/blog/building-og.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: "AetherCraft",
    type: "article",
    publishedTime: published,
    modifiedTime: published,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "A finished Barracks standing beside the camp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Building",
  description,
  datePublished: published,
  dateModified: published,
  image: [`https://www.aethercraft.online${ogImage}`],
  mainEntityOfPage: `https://www.aethercraft.online${path}`,
  author: { "@type": "Organization", name: "AetherCraft" },
  publisher: { "@type": "Organization", name: "AetherCraft" },
  video: {
    "@type": "VideoObject",
    name: "An Artisan raises a Barracks",
    description:
      "An Artisan opens the build tray, marks the paving with a blue grid, and raises a second Barracks beside the camp.",
    thumbnailUrl: `https://www.aethercraft.online${poster}`,
    uploadDate: published,
    contentUrl: "https://www.aethercraft.online/blog/building.mp4",
  },
};

export default function BuildingPostPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#151e21]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="border-b border-white/10 px-4 py-3 md:px-8">
        <Link
          href="/"
          className="text-sm tracking-wide text-white/80 transition-colors hover:text-white"
        >
          ← AetherCraft
        </Link>
      </header>

      <article className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 md:px-8 md:py-24">
        <p className="mb-4 text-xs tracking-wide text-accent md:text-sm">
          BLOG
          <span className="px-2 text-white/40">|</span>
          <time className="text-white/60" dateTime={published}>
            20/12/2026
          </time>
        </p>
        <h1 className="mb-6 text-4xl md:text-6xl">Building</h1>
        <p className="mb-12 font-reading text-lg leading-relaxed text-white/80 md:text-xl">
          An Artisan can raise a hall now. I recorded the tray opening, a blue
          grid on the paving, and a second Barracks coming up beside the camp.
        </p>

        <section>
          <h2 className="mb-4 text-xl md:text-2xl">The tray</h2>
          <figure>
            <video
              className="aspect-video w-full bg-black"
              controls
              playsInline
              preload="metadata"
              poster={poster}
              title="An Artisan raises a Barracks"
            >
              <source src="/blog/building.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 font-reading text-sm leading-relaxed text-white/60">
              The tray opens, the grid marks the stone, and the hall fills in.
            </figcaption>
          </figure>
          <p className="mt-6 font-reading text-base leading-7 text-white/80">
            I select an Artisan. The last diamond on the command row reads B,
            BUILD. The tray comes up over the dock. Barracks is two hundred.
            Home base is four hundred. The other tiles stay dark.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            A click on Barracks puts the tray away. A pale blue grid follows
            the cursor across the paving. The next click on open stone spends
            the stockpile, and the ring in the corner drops.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">The hall</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            The shell arrives thin. Courtyard, walls, the gate: all of it a
            ghost on the stone. The Artisan walks to the site and works it.
            The hall fills in until it stands like the one already on the
            paving, silver, with a statue at the gate.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            That is the loop I wanted this clip to show. Mine the leak, spend
            the stockpile, and put another Barracks on the ground.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">BUILD</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            The B diamond is the build control. It shows when a worker is
            selected. B opens the same tray. B again, or Escape, puts it away.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            The grid is the footprint. Cyan glass on the paving, brighter
            lines over it. You slide it until the hall sits where you want it.
          </p>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
}
