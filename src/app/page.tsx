import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ComingSoonButton } from "@/components/ComingSoonButton";
import { Hero } from "@/components/Hero";
import { SectionFrame } from "@/components/SectionFrame";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const features = [
  {
    src: "/AetherCraft/HeroCollage.png",
    alt: "Three Races to Play",
    title: "THREE RACES TO PLAY",
    body: "ANCIENT RACES ENTER THE BATTLEFIELD WITH UNIQUE PLAYSTYLES & UNITS.",
  },
  {
    src: "/Covenant/Campaign.jpg",
    alt: "Free Single Player First Campaign",
    title: "FREE SINGLE PLAYER FIRST CAMPAIGN",
    body: "CREATE YOUR CUSTOM HERO TO PIT AGAINST THE FORCES OF AETHERCRAFT",
  },
  {
    src: "/AetherCraft/Battlefield.png",
    alt: "Enter the Multiplayer Arena",
    title: "ENTER THE MULTIPLAYER ARENA",
    body: "PUT YOUR SKILLS TO THE TEST IN PVP MULTIPLAYER BATTLES",
  },
];

const races = [
  {
    background: "/Astrals/astrals-splash-palette.jpg",
    backgroundAlt: "Astrals Background",
    portrait: "/AstralMage.png",
    portraitAlt: "Astral Mage",
    portraitWidth: 600,
    portraitHeight: 800,
    title: "THE ASTRALS",
    body: "CELESTIAL WINGED PEOPLE, CHANNELING STAR MAGIC THROUGH MUSIC.",
  },
  {
    background: "/Covenant/covenant-splash-palette.jpg",
    backgroundAlt: "Covenant Background",
    portrait: "/CovenantDemon.png",
    portraitAlt: "Covenant Demon",
    portraitWidth: 500,
    portraitHeight: 667,
    title: "THE COVENANT",
    body: "A FUTURISTIC WARRING NATION BOUND BY A DIVINE CONTRACT, SIN TURNS THEM INTO DEMONS, VIRTUE INTO ANGELS.",
  },
  {
    background: "/Ascendants/ascendants-splash-palette.jpg",
    backgroundAlt: "Ascendants Background",
    portrait: "/LotusPriestess.png",
    portraitAlt: "Lotus Priestess",
    portraitWidth: 500,
    portraitHeight: 667,
    title: "THE ASCENDANT",
    body: "MYTHICAL LUNAR HUMAN-MONKEY HYBRIDS WITH CRESCENT MAGIC.",
  },
];

function LampWash() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,rgba(168,186,188,0.2)_0%,rgba(21,30,33,0.12)_58%,transparent_100%)] blur-2xl" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Hero />

      <SectionFrame className="overflow-hidden bg-[#151e21] px-8 py-20">
        <LampWash />
        <div className="container relative z-10 mx-auto flex flex-1 flex-col justify-center">
          <h2 className="mb-24 text-left text-4xl md:text-8xl">FEATURES</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col">
                <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={feature.src}
                    alt={feature.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <h3 className="mb-4 text-base md:text-2xl">{feature.title}</h3>
                <p className="text-xs md:text-lg">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionFrame>

      <SectionFrame className="bg-[#080d0f] px-8 py-20">
        <div className="container relative z-10 mx-auto flex flex-1 flex-col justify-center">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-left text-4xl md:text-8xl">NEWS</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Link
              href="/blog/building"
              className="group flex flex-col transition-opacity hover:opacity-90"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-sm">
                <Image
                  src="/blog/building.jpg"
                  alt="A finished Barracks standing beside the camp"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <svg
                      className="h-8 w-8 text-white md:h-10 md:w-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-accent md:text-sm">
                  BLOG
                </span>
                <span className="text-white/40">|</span>
                <span className="text-xs text-white/60 md:text-sm">
                  20/12/2026
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-accent md:text-xl">
                Building
              </h3>
              <p className="text-xs text-white/70 md:text-sm">
                An Artisan can raise a Barracks now. The labour is theirs. What
                goes on the ground, and where, is yours.
              </p>
            </Link>
            <Link
              href="/blog/aether"
              className="group flex flex-col transition-opacity hover:opacity-90"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-sm">
                <Image
                  src="/blog/aether.jpg"
                  alt="An Artisan mining a cyan aether node"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <svg
                      className="h-8 w-8 text-white md:h-10 md:w-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-accent md:text-sm">
                  BLOG
                </span>
                <span className="text-white/40">|</span>
                <span className="text-xs text-white/60 md:text-sm">
                  15/12/2026
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-accent md:text-xl">
                Aether
              </h3>
              <p className="text-xs text-white/70 md:text-sm">
                Artisans can mine aether now. One stockpile pays for buildings,
                units, and hero spells, and you decide which.
              </p>
            </Link>
            <Link
              href="/blog/blackened-cracks"
              className="group flex flex-col transition-opacity hover:opacity-90"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-sm">
                <Image
                  src="/blog/blackened-cracks.jpg"
                  alt="Militia walking past a fallen stone wing"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <svg
                      className="h-8 w-8 text-white md:h-10 md:w-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-accent md:text-sm">
                  BLOG
                </span>
                <span className="text-white/40">|</span>
                <span className="text-xs text-white/60 md:text-sm">
                  15/12/2026
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-accent md:text-xl">
                The Blackened Cracks
              </h3>
              <p className="text-xs text-white/70 md:text-sm">
                I sent four Militia down the shelf road, past a fallen wing.
                The ability row beneath them is waiting for a hero.
              </p>
            </Link>
            <Link
              href="/blog/drawing-aggro"
              className="group flex flex-col transition-opacity hover:opacity-90"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-sm">
                <Image
                  src="/blog/drawing-aggro.jpg"
                  alt="Militia drawing aggro on a lava plain"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <svg
                      className="h-8 w-8 text-white md:h-10 md:w-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-accent md:text-sm">
                  BLOG
                </span>
                <span className="text-white/40">|</span>
                <span className="text-xs text-white/60 md:text-sm">
                  15/12/2026
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-accent md:text-xl">
                Drawing aggro
              </h3>
              <p className="text-xs text-white/70 md:text-sm">
                The demons on the lava plain turn and close. I think the fight
                started when I gave the order to leave the bridge.
              </p>
            </Link>
            <Link
              href="/blog/mauler"
              className="group flex flex-col transition-opacity hover:opacity-90"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-sm">
                <Image
                  src="/blog/mauler-reckoning.jpg"
                  alt="Militia closing on a Mauler"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <svg
                      className="h-8 w-8 text-white md:h-10 md:w-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-accent md:text-sm">
                  BLOG
                </span>
                <span className="text-white/40">|</span>
                <span className="text-xs text-white/60 md:text-sm">
                  25/10/2026
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-accent md:text-xl">
                Mauler
              </h3>
              <p className="text-xs text-white/70 md:text-sm">
                Eight Militia attack-move onto one Mauler and lose. Their own
                hits fill Reckoning, and his next swing chops the arc.
              </p>
            </Link>
            <Link
              href="/hollowborn-arcanist"
              className="group flex flex-col transition-opacity hover:opacity-90"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-sm">
                <Image
                  src="/HollowbornArcanistNewsImage.jpg"
                  alt="Hollowborn Arcanist"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm md:h-20 md:w-20">
                    <svg
                      className="h-8 w-8 text-white md:h-10 md:w-10"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-semibold text-accent md:text-sm">
                  RELEASE
                </span>
                <span className="text-white/40">|</span>
                <span className="text-xs text-white/60 md:text-sm">
                  19/12/2025
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-accent md:text-xl">
                Hollowborn Arcanist Volume 1
              </h3>
              <p className="text-xs text-white/70 md:text-sm">
                Exciting news! We are rolling out the release of the first
                volume of the Hollowborn Arcanist series, page by page,
                completely free.
              </p>
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame>
        <h2 className="absolute top-20 left-1/2 z-20 -translate-x-1/2 text-4xl text-white md:text-8xl">
          RACES
        </h2>
        <div className="grid h-[300vh] grid-cols-1 md:h-screen md:grid-cols-3">
          {races.map((race) => (
            <div
              key={race.title}
              className="relative flex flex-col items-center justify-center overflow-hidden"
            >
              <Image
                src={race.background}
                alt={race.backgroundAlt}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="absolute inset-0 z-0 bg-black/72" />
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
                <Image
                  src={race.portrait}
                  alt={race.portraitAlt}
                  width={race.portraitWidth}
                  height={race.portraitHeight}
                  className="h-auto max-h-[70%] w-auto max-w-[min(100%,24rem)] object-contain"
                />
                <div className="absolute right-0 bottom-0 left-0 p-8 text-center">
                  <h3 className="mb-4 text-base font-bold text-white md:text-2xl">
                    {race.title}
                  </h3>
                  <p className="text-xs text-white md:text-lg">{race.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame className="overflow-hidden bg-[#151e21] px-8 py-20">
        <LampWash />
        <div className="container relative z-10 mx-auto flex flex-1 flex-col justify-center">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            <h2 className="text-left text-4xl md:col-span-2 md:text-8xl">
              GALLERY
            </h2>
            <div className="md:col-span-1">
              <div className="relative aspect-[3/4] h-full w-full overflow-hidden rounded-sm md:aspect-auto">
                <Image
                  src="/Astrals/HarmonicDevourer.jpg"
                  alt="Harmonic Devourer"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 25vw, 100vw"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-12 md:col-span-1">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                <Image
                  src="/Astrals/HarmoniaPrime.jpg"
                  alt="Harmonia Prime"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 25vw, 100vw"
                />
              </div>
              <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                <Image
                  src="/Cepharim/SkyKraken.jpg"
                  alt="Sky Kraken"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 25vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionFrame>

      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
        <Image
          src="/AetherCraft/AetherCraftCinematic-palette.jpg"
          alt=""
          fill
          loading="lazy"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 z-[1] bg-black/[0.59]" />
        <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-8 text-center">
          <h2 className="font-serif text-4xl md:text-7xl">READY, CHANELLER?</h2>
          <p className="max-w-3xl text-base md:text-xl">
            TAKE COMMAND OF THE AETHER AND LEAD YOUR ARMIES TO VICTORY.
          </p>
          <ComingSoonButton className="mt-4" />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
