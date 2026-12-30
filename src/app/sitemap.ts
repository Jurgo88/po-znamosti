import type { MetadataRoute } from "next";
import { GUIDES, GUIDES_UPDATED, guidePath } from "@/data/guides";
import { LEGAL_UPDATED_ISO } from "@/data/legal";
import { PUBLIC_CONTENT_UPDATED, SITE } from "@/lib/site";

/** Len verejné stránky. Súkromné časti aplikácie sem nepatria. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("/", PUBLIC_CONTENT_UPDATED, 1),
    page("/ako-to-funguje", PUBLIC_CONTENT_UPDATED, 0.8),
    page("/caste-otazky", PUBLIC_CONTENT_UPDATED, 0.8),
    page("/sluzby", GUIDES_UPDATED, 0.8),
    ...GUIDES.map((g) => page(guidePath(g), g.updated, 0.8)),
    page("/sukromie", LEGAL_UPDATED_ISO, 0.3),
    page("/podmienky", LEGAL_UPDATED_ISO, 0.3),
  ];
}
