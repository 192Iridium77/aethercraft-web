export const SITE_ORIGIN = "https://www.aethercraft.online";

export const SITE_NAME = "AetherCraft";

export const SITE_DESCRIPTION =
  "An ethereal realm where heroes fight for victory — a real-time strategy game with heroes.";

export const SITE_LOGO = `${SITE_ORIGIN}/AetherCraft/SimpleLogo.png`;

export const SITE_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export const ITCH_URL = "https://aethercraft.itch.io/aethercraft";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const organizationId = `${SITE_ORIGIN}/#organization`;
const websiteId = `${SITE_ORIGIN}/#website`;
const gameId = `${SITE_ORIGIN}/#game`;

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      url: SITE_ORIGIN,
      logo: SITE_LOGO,
      email: "dev@hyperlexai.com",
      sameAs: [ITCH_URL],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      url: SITE_ORIGIN,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "VideoGame",
      "@id": gameId,
      name: SITE_NAME,
      url: SITE_ORIGIN,
      description: SITE_DESCRIPTION,
      image: SITE_OG_IMAGE,
      genre: "Real-time strategy",
      playMode: ["SinglePlayer", "MultiPlayer"],
      publisher: { "@id": organizationId },
    },
  ],
};
