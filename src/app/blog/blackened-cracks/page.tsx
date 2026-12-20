import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

const title = "The Blackened Cracks — AetherCraft";
const description =
  "I sent four Militia down the shelf road, past the broken statues, and into the Blackened Cracks.";
const path = "/blog/blackened-cracks";
const published = "2026-12-15";
const poster = "/blog/blackened-cracks.jpg";
const ogImage = "/blog/blackened-cracks-og.jpg";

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
        alt: "Militia walking past a fallen stone wing",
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
  headline: "The Blackened Cracks",
  description,
  datePublished: published,
  dateModified: published,
  image: [`https://www.aethercraft.online${ogImage}`],
  mainEntityOfPage: `https://www.aethercraft.online${path}`,
  author: { "@type": "Organization", name: "AetherCraft" },
  publisher: { "@type": "Organization", name: "AetherCraft" },
  video: {
    "@type": "VideoObject",
    name: "Four Militia walk the Blackened Cracks",
    description:
      "Four Militia pass a fallen wing and broken statues, then follow the path down the shelf.",
    thumbnailUrl: `https://www.aethercraft.online${poster}`,
    uploadDate: published,
    contentUrl: "https://www.aethercraft.online/blog/blackened-cracks.mp4",
  },
};

export default function BlackenedCracksPostPage() {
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
            15/12/2026
          </time>
        </p>
        <h1 className="mb-6 text-4xl md:text-6xl">The Blackened Cracks</h1>
        <p className="mb-12 font-reading text-lg leading-relaxed text-white/80 md:text-xl">
          I sent four Militia down the shelf road so you can see the Blackened
          Cracks as they actually play. They pass what the angels left
          standing, and then they take the path down.
        </p>

        <section>
          <h2 className="mb-4 text-xl md:text-2xl">The shelf road</h2>
          <figure>
            <video
              className="aspect-video w-full bg-black"
              controls
              playsInline
              preload="metadata"
              poster={poster}
              title="Four Militia walk the Blackened Cracks"
            >
              <source src="/blog/blackened-cracks.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 font-reading text-sm leading-relaxed text-white/60">
              Four Militia, past a fallen wing, toward the broken colonnade.
            </figcaption>
          </figure>
          <p className="mt-6 font-reading text-base leading-7 text-white/80">
            The paving still holds. The statues do not. A stone wing lies where
            it fell, pillars stand snapped along the cliff, and lava has opened
            in the joints of the road. The squad keeps walking. The pale wall
            stays on one side. The path drops away on the other.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            This is the Blackened Cracks. I wanted the high shelf to read as
            old stone and broken light. Below it the ground has already gone
            dark, and the road is the way down.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">Q W E R</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            The diamonds along the bottom are the ability row. Q, W, E, and R.
            Militia do not have a Q ability yet. They will not have W, E, or R.
            This squad attacks and walks. Those letters stay empty on them.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            The hero is who the row is for. A hero stays with you across a
            fight, buys gear, and comes back after dying. In a match they
            equip four active spells, one on each letter, from a racial set
            and a class pool. A class can hold twelve: three small, three
            medium, three large, and three ultra. Small is a tool or a poke.
            Ultra is the spell you build the fight around, or a transformation.
            You bring four. The Militia never take W, E, or R, and Q on them
            is still to come.
          </p>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
}
