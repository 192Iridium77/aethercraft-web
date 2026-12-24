import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

const title = "The Blackened Cracks — AetherCraft";
const description =
  "Four Militia walk the shelf road past a fallen wing and broken statues. The QWER row under them is empty, and it is meant for heroes.";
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
          This clip looks like four soldiers going for a walk. I recorded it
          to show two things: the ground they are walking on, and the row of
          diamonds beneath them that they cannot use.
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
            I send four Militia down the shelf road. They pass a stone wing
            lying where it fell, then the broken statues, then pillars snapped
            along the cliff. The pale wall stays on one side. The path drops
            away on the other.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            The paving still holds. The statues do not. Lava has opened in the
            joints of the road, and the squad keeps walking.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">The road tells you where you are</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            This is the Blackened Cracks. I wanted the high shelf to read as
            old stone and broken light, the part the angels left standing.
            Below it the ground has already gone dark, and the road is the way
            down.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            A ruin can be decoration. I wanted this one to give a direction.
            Pale stone is behind you, black stone is ahead, and you can tell
            which way you are going without looking at the map.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">The row belongs to the hero</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            The diamonds along the bottom are the ability row: Q, W, E, and R.
            The obvious reading is that every unit you select should fill it.
            I do not think it should.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            Militia are soldiers. This squad walks and attacks, and you
            command it by deciding where it goes. A hero stays with you across
            a fight, buys gear, and comes back after dying. That is who the
            row is for.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">Twelve spells, four letters</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            In a match a hero equips four active spells, one on each letter,
            from a racial set and a class pool. A class can hold twelve: three
            small, three medium, three large, and three ultra.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            Small is a tool or a poke. Ultra is the spell you build the fight
            around, or a transformation. You bring four. The limit is the
            point, because the eight you leave behind say as much about your
            hero as the four you take.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">What is still to come</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            Militia do not have a Q ability yet. It is still to come. They
            will not have W, E, or R, so those three letters will stay empty
            on them.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">Someone gave the order</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            Nothing on the shelf makes the squad take the road. The four
            Militia go down because I sent them. When a hero walks the same
            stone, the row will be full, and what is on it will be your choice
            as well.
          </p>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
}
