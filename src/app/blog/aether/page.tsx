import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

const title = "Aether — AetherCraft";
const description =
  "Artisans can mine aether now. The number in the top-right ring is the stockpile, and buildings, units, and hero spells all spend it.";
const path = "/blog/aether";
const published = "2026-12-15";
const poster = "/blog/aether.jpg";
const ogImage = "/blog/aether-og.jpg";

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
        alt: "An Artisan mining a cyan aether node",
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
  headline: "Aether",
  description,
  datePublished: published,
  dateModified: published,
  image: [`https://www.aethercraft.online${ogImage}`],
  mainEntityOfPage: `https://www.aethercraft.online${path}`,
  author: { "@type": "Organization", name: "AetherCraft" },
  publisher: { "@type": "Organization", name: "AetherCraft" },
  video: {
    "@type": "VideoObject",
    name: "An Artisan mines an aether node",
    description:
      "An Artisan works a glass node beside the camp. The aether gauge climbs.",
    thumbnailUrl: `https://www.aethercraft.online${poster}`,
    uploadDate: published,
    contentUrl: "https://www.aethercraft.online/blog/aether.mp4",
  },
};

export default function AetherPostPage() {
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
        <h1 className="mb-6 text-4xl md:text-6xl">Aether</h1>
        <p className="mb-12 font-reading text-lg leading-relaxed text-white/80 md:text-xl">
          You can mine aether now. The clip looks like a worker gathering a
          resource, and it is. This post is about what that resource is, and
          why there is only one of it.
        </p>

        <section>
          <h2 className="mb-4 text-xl md:text-2xl">An Artisan works the leak</h2>
          <figure>
            <video
              className="aspect-video w-full bg-black"
              controls
              playsInline
              preload="metadata"
              poster={poster}
              title="An Artisan mines an aether node"
            >
              <source src="/blog/aether.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 font-reading text-sm leading-relaxed text-white/60">
              An Artisan works the node. Militia cross the paving as the
              gauge moves.
            </figcaption>
          </figure>
          <p className="mt-6 font-reading text-base leading-7 text-white/80">
            An Artisan stands at a cyan glass node beside the camp and mines
            it. Then the load is carried home. The ring in the top right reads
            500 when the clip starts and 510 by the end.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            That is a small change, and it is the one everything else waits
            on. Every trained unit and every hall is paid for out of that
            number.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">What the leak is</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            Aether is already in the air. A mind spends it to collapse a
            possibility into a fact: a spell, a machine, the next moment of a
            life that still has the energy to continue.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            A map is not evenly full of it. Thick ground runs hot. Mana
            returns faster, high machinery thrives, and the creatures born
            from aether come looking. Thin ground stays dull and physical, and
            safer for it.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            The aether in the air and the aether you can hold are different
            things to a commander. The part you can hold leaks out of the
            stone. Workers mine that leak the way a field mines oil, carry it
            home, and spend the stockpile on the army.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">Why they fight over it</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            Angels call the same substance down by prayer and take the answer
            as God&apos;s. Demons spend it on torture, chaos, and deception.
            Everyone else is here for their own use of it.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            The substance does not choose between them. The leaks are what the
            war is about, and what the aether is for depends on who carries it
            home.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">One count pays for everything</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            A building, a trained unit, and a hero&apos;s spell all come out
            of the same count. I wanted one resource so that every purchase is
            also a refusal. Aether spent on a hall is aether the hero does not
            have for a spell.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            Two resources would let you be rich in one and poor in the other.
            With one, you have what you have, and you have to say what matters
            most.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">Cyan is for the ring</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            The frame around this clip is the new HUD. The number inside the
            top-right ring is the stockpile you can spend. The Artisan at the
            node is the one raising it.
          </p>
          <p className="mt-4 font-reading text-base leading-7 text-white/80">
            I kept cyan for that count on purpose. The portrait, the command
            diamonds, and the map stay quiet so the ring is the thing you
            check.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-4 text-xl md:text-2xl">Who decides what it is for</h2>
          <p className="font-reading text-base leading-7 text-white/80">
            An Artisan can fill the stockpile. An Artisan cannot tell you what
            it is for. A hall, a squad, or a spell: the ring only shows what
            you can afford, and the decision stays with you.
          </p>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
}
