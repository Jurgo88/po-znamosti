import Link from "next/link";
import { GUIDES, guidePath } from "@/data/guides";
import { PageHead } from "@/components/page-head";
import { IconArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "/sluzby",
  "Ako nájsť dobrého majstra",
  "Na čo sa opýtať elektrikára, inštalatéra, stolára, maliara a obkladača, čo si pripraviť pred obhliadkou a čo zistiť od známeho, ktorý majstra odporúča.",
);

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: `${SITE.url}/sluzby`,
          name: "Ako nájsť dobrého majstra",
          inLanguage: "sk",
          isPartOf: { "@id": `${SITE.url}/#website` },
          hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.title, url: SITE.url + guidePath(g) })),
        }}
      />
      <PageHead eyebrow="Rady pred výberom" title="Ako nájsť dobrého majstra">
        Odporúčanie od známeho je dobrý začiatok. Tu nájdeš, čo sa majstra opýtať, čo si pripraviť a
        kedy radšej hľadať ďalej.
      </PageHead>
      <ul className="divide-y divide-hair rounded-ui border border-hair bg-white shadow-card">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link
              href={guidePath(g)}
              className="group flex items-center justify-between gap-5 p-5 transition-colors hover:bg-brand-50 sm:p-6"
            >
              <span>
                <span className="block text-[17px] font-bold group-hover:text-brand">{g.name}</span>
                <span className="mt-1 block leading-relaxed text-muted">{g.teaser}</span>
              </span>
              <span className="shrink-0 text-brand">
                <IconArrowRight size={20} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
