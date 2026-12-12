import type { MetadataRoute } from "next";
import { PRIVATE_PATHS, SITE } from "@/lib/site";

/**
 * Verejné stránky môžu čítať všetci, aj AI vyhľadávače (ChatGPT, Perplexity,
 * Claude, Gemini). Súkromná sieť, profily a pozvánky sú zakázané pre všetkých.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: PRIVATE_PATHS }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
