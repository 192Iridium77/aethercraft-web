import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

const title = "Drawing aggro — AetherCraft";
const description =
  "I recorded Militia attack-moving onto the lava plain. The demons already there turn and close.";
const path = "/blog/drawing-aggro";
const published = "2026-12-15";
const poster = "/blog/drawing-aggro.jpg";
const ogImage = "/blog/drawing-aggro-og.jpg";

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
        alt: "Militia drawing aggro on a lava plain",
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
  headline: "Drawing aggro",
  description,
  datePublished: published,
  dateModified: published,
  image: [`https://www.aethercraft.online${ogImage}`],
  mainEntityOfPage: `https://www.aethercraft.online${path}`,
  author: { "@type": "Organization", name: "AetherCraft" },
  publisher: { "@type": "Organization", name: "AetherCraft" },
  video: {
    "@type": "VideoObject",
    name: "Militia draw aggro on the lava plain",
    description:
      "Militia attack-move off the dark bridge. Demons on the lava plain turn and close.",
    thumbnailUrl: `https://www.aethercraft.online${poster}`,
    uploadDate: published,
    contentUrl: "https://www.aethercraft.online/blog/drawing-aggro.mp4",
  },
};

export default function DrawingAggroPostPage() {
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
        <h1 className="mb-6 text-4xl md:text-6xl">Drawing aggro</h1>
        <p className="mb-12 font-reading text-lg leading-relaxed text-white/80 md:text-xl">
          Past the bridge the ground belongs to the demons. I recorded an
          attack-move onto that plain, because walking onto it is the fight.
        </p>

        <section>
          <h2 className="mb-4 text-xl md:text-2xl">The plain</h2>
          <figure>
            <video
              className="aspect-video w-full bg-black"
              controls
              playsInline
              preload="metadata"
              poster={poster}
              title="Militia draw aggro on the lava plain"
            >
              <source src="/blog/drawing-aggro.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 font-reading text-sm leading-relaxed text-white/60">
              Attack-move off the bridge. The shapes on the lava turn and come.
            </figcaption>
          </figure>
          <p className="mt-6 font-reading text-base leading-7 text-white/80">
            The Militia leave the dark bridge and take an attack-move across
            the plain. Lava has split the rock. A few demons are already out
            there, small against the stone, and they were waiting to be seen.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            The order mark goes down. Lines run back to the squad. The demons
            in range turn and close, and the fight starts because the Militia
            stepped onto their ground.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            I think that is the useful part of the clip. You do not have to
            click each demon. You send the squad onto their ground, and the
            ones in range come to you.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">The lens</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            The circle in the bottom right is the new minimap. I wanted it to
            read as a glass lens, not a square pasted in the corner. The wedge
            inside it is the camera. Your squad is a cyan mark. A demon is
            violet, and only while you can see them.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            On this plain the camera is a long way from the bridge. The lens
            is how that distance stays readable: the fight is a few marks on
            the lava, and the rest of the map is still there when you glance
            down. Click the glass and the camera goes to that ground.
          </p>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
}
