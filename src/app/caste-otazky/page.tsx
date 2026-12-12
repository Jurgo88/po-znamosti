import Link from "next/link";
import { FAQ } from "@/data/faq";
import { PageHead } from "@/components/page-head";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "/caste-otazky",
  "Časté otázky",
  "Ako funguje hľadanie majstra cez známych, čo znamená zaručiť sa, kto vidí tvoj profil, koľko to stojí a ako sa do Po známosti dostaneš.",
);

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: `${SITE.url}/caste-otazky`,
          inLanguage: "sk",
          mainEntity: FAQ.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <PageHead eyebrow="Časté otázky" title="Na čo sa ľudia pýtajú">
        Krátke odpovede o tom, ako Po známosti funguje. Ak tu niečo chýba, napíš na{" "}
        <a href={`mailto:${SITE.email}`} className="link">
          {SITE.email}
        </a>
        .
      </PageHead>

      <ol className="divide-y divide-hair rounded-ui border border-hair bg-white shadow-card">
        {FAQ.map(({ q, a }, i) => (
          <li key={q} className="grid gap-x-5 gap-y-1.5 p-5 sm:grid-cols-[2rem_1fr] sm:p-6">
            <span aria-hidden className="text-sm font-medium text-brand tabular-nums sm:pt-0.5">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="text-[17px] font-bold text-balance">{q}</h2>
              <p className="mt-1.5 leading-relaxed text-muted">{a}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="text-muted">
        Podrobnejšie v časti{" "}
        <Link href="/ako-to-funguje" className="link">
          Ako to funguje
        </Link>
        .
      </p>
    </div>
  );
}
