import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, GUIDES, guidePath } from "@/data/guides";
import { Chain } from "@/components/chain";
import { JsonLd } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { pageMetadata, SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const guide = getGuide((await params).slug);
  return guide ? pageMetadata(guidePath(guide), guide.metaTitle, guide.description) : {};
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[0.5rem_1fr] gap-3 leading-relaxed">
          <span aria-hidden className="mt-[0.6em] size-2 rounded-[2px] bg-brand" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const url = SITE.url + guidePath(guide);
  const publisher = { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url };

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: guide.title,
              description: guide.description,
              url,
              mainEntityOfPage: url,
              image: SITE.url + SITE.ogImage,
              inLanguage: "sk",
              datePublished: "2026-12-30",
              dateModified: guide.updated,
              author: publisher,
              publisher,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Ako nájsť majstra", item: `${SITE.url}/sluzby` },
                { "@type": "ListItem", position: 2, name: guide.name, item: url },
              ],
            },
          ],
        }}
      />

      <div className="space-y-5">
        <nav aria-label="Omrvinková navigácia" className="text-sm text-muted">
          <Link href="/sluzby" className="link">
            Ako nájsť majstra
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span aria-current="page">{guide.name}</span>
        </nav>
        <PageHead title={guide.title} />
        <p className="text-lg leading-relaxed">{guide.intro}</p>
      </div>

      <section className="space-y-4">
        <h2 className="section-title">Čo si pripraviť, než zavoláš</h2>
        <Bullets items={guide.prepare} />
      </section>

      <section className="space-y-4">
        <h2 className="section-title">Čo sa opýtať pred začatím prác</h2>
        <dl className="divide-y divide-hair rounded-ui border border-hair bg-white shadow-card">
          {guide.questions.map(({ q, why }) => (
            <div key={q} className="p-5 sm:p-6">
              <dt className="font-bold text-balance">{q}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">{why}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className="section-title">{guide.special.title}</h2>
        {guide.special.paragraphs.map((p) => (
          <p key={p} className="leading-relaxed">
            {p}
          </p>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="section-title">Od čoho závisí cena</h2>
        <p className="leading-relaxed">{guide.price}</p>
      </section>

      <section className="space-y-4">
        <h2 className="section-title">Kedy radšej hľadať ďalej</h2>
        <Bullets items={guide.warnings} />
        <p className="leading-relaxed text-muted">
          Či má majster živnosť, si overíš podľa mena alebo IČO v{" "}
          <a href="https://www.zrsr.sk" className="link" rel="noopener">
            živnostenskom registri
          </a>
          . Cenu, rozsah a termín si nechaj potvrdiť písomne, stačí aj e-mail.
        </p>
      </section>

      <section className="space-y-5 rounded-ui bg-brand p-6 text-white sm:p-8">
        <Chain people={["Ty", "tvoj známy", guide.chainEnd]} size="md" inverse />
        <div className="space-y-3">
          <h2 className="text-lg font-bold">Čo sa opýtať známeho, ktorý ho odporúča</h2>
          <ul className="space-y-2">
            {guide.askFriend.map((q) => (
              <li key={q} className="border-l-2 border-white/40 pl-3 leading-relaxed">
                {q}
              </li>
            ))}
          </ul>
        </div>
        <p className="leading-relaxed text-white/75">
          V Po známosti vidíš, kto z tvojich známych alebo ich známych sa za majstra zaručil, aj s
          jeho vlastnou vetou. Do siete sa vstupuje cez pozvánku a je to zadarmo.
        </p>
        <Link href="/ako-to-funguje" className="btn bg-white text-brand hover:bg-brand-50">
          Ako to funguje
        </Link>
      </section>

      <nav aria-label="Ďalšie remeslá" className="space-y-3">
        <h2 className="section-title">Hľadáš niekoho iného?</h2>
        <ul className="flex flex-wrap gap-2">
          {GUIDES.filter((g) => g !== guide).map((g) => (
            <li key={g.slug}>
              <Link href={guidePath(g)} className="chip">
                {g.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
