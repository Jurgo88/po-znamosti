/** Verejné údaje o stránke pre SEO, zdieľanie a AI vyhľadávače. */
export const SITE = {
  url: "https://poznamosti.sk",
  name: "Po známosti",
  title: "Po známosti – majstri a služby odporúčané známymi",
  description:
    "Nájdi stolára, elektrikára, účtovníčku či inú službu cez ľudí, ktorých poznáš. Odporúčania len od známych a známych tvojich známych, bez anonymných recenzií.",
  email: "info@poznamosti.sk",
  locale: "sk_SK",
  ogImage: "/og.png",
} as const;

/**
 * Súkromné časti aplikácie. Sú za prihlásením a obsahujú osobné údaje,
 * preto ich vyhľadávače ani AI roboty nesmú prechádzať ani indexovať.
 */
export const PRIVATE_PATHS = [
  "/api/",
  "/hladat",
  "/clovek/",
  "/siet",
  "/profil",
  "/odporucit",
  "/pozvanka/",
  "/prihlasenie",
  "/zabudnute-heslo",
  "/nove-heslo",
];

/** Dátum poslednej zmeny verejných textov (pre sitemap.xml). */
export const PUBLIC_CONTENT_UPDATED = "2026-12-12";

/** Metadata verejnej podstránky: titulok, popis, kanonická URL a náhľad pri zdieľaní. */
export function pageMetadata(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      locale: SITE.locale,
      siteName: SITE.name,
      url: path,
      title: `${title} · ${SITE.name}`,
      description,
      images: [{ url: SITE.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} · ${SITE.name}`,
      description,
      images: [SITE.ogImage],
    },
  };
}
