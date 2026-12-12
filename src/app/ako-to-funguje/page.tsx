import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { PageHead } from "@/components/page-head";
import { Chain } from "@/components/chain";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "/ako-to-funguje",
  "Ako to funguje",
  "Pozveš známych, zaručíš sa za majstrov, s ktorými máš dobrú skúsenosť, a nájdeš služby cez známych svojich známych. Kontakt je priamy, bez sprostredkovateľa.",
);

const STEPS = [
  {
    title: "Pozveš ľudí, ktorých naozaj poznáš",
    text: "Pošleš im jednorazový odkaz. Kto ho prijme, je tvoj známy v sieti. Verejná registrácia nie je, každý tu je, lebo ho niekto pozná.",
    chain: ["Ty", "Peter"],
  },
  {
    title: "Zaručíš sa za majstrov, s ktorými máš skúsenosť",
    text: "Stolár, ktorý vám robil kuchyňu, alebo účtovníčka, ktorej veríš. Pripíšeš krátku vetu, čo pre teba robili. Majster nemusí mať účet, pošleš mu pozvánku.",
    chain: ["Ty", "Marek, stolár"],
  },
  {
    title: "Hľadáš cez známych aj ich známych",
    text: "Vyberieš službu a okres. Uvidíš ľudí, za ktorých sa zaručil tvoj známy alebo známy tvojho známeho, a celú cestu k nim.",
    chain: ["Ty", "Peter", "Marek, stolár"],
  },
  {
    title: "Ozveš sa priamo",
    text: "Napíšeš cez formulár, správa príde majstrovi e-mailom. Ak zverejnil telefón, zavoláš mu. Známy v strede nemusí nič sprostredkovať.",
    chain: ["Ty", "Marek, stolár"],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE.url}/ako-to-funguje`,
          name: "Ako funguje Po známosti",
          inLanguage: "sk",
          isPartOf: { "@id": `${SITE.url}/#website` },
        }}
      />
      <PageHead eyebrow="Ako to funguje" title="Odporúčanie, za ktorým stojí konkrétny človek">
        Keď potrebuješ dobrého majstra, opýtaš sa známych. Po známosti robí presne to, len vidíš
        naraz odporúčania od všetkých svojich známych aj od ich známych.
      </PageHead>

      <ol className="space-y-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="card grid gap-4 sm:grid-cols-[2.5rem_1fr]">
            <span
              className={`grid size-10 place-items-center rounded-ui text-sm font-bold ${i === 0 ? "bg-brand text-white" : "border-2 border-brand bg-white text-brand"}`}
            >
              {i + 1}
            </span>
            <div className="space-y-2">
              <h2 className="text-[17px] font-bold">{s.title}</h2>
              <p className="leading-relaxed text-muted">{s.text}</p>
              <div className="pt-1">
                <Chain people={s.chain} />
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="space-y-3">
        <h2 className="section-title">Prečo najviac cez jedného známeho</h2>
        <p className="leading-relaxed text-muted">
          Za odporúčaním od kamaráta vieš, kto stojí. Pri známom tvojho známeho ešte vieš, koho sa
          opýtať. Ďalej sa dôvera stráca, preto hľadanie končí pri druhom kroku. Profily, kontakty a
          odporúčania vidia len ľudia v tvojej sieti, nie sú verejné na internete.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="section-title">Aké služby tu ľudia odporúčajú</h2>
        <ul className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug} className="rounded-ui border border-line bg-white px-3 py-1.5 text-sm">
              {c.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-ui bg-brand p-6 text-white sm:p-8">
        <div>
          <p className="text-lg font-bold">Máš pozvánku od známeho?</p>
          <p className="mt-1 text-white/75">Otvor odkaz z pozvánky alebo sa prihlás.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/prihlasenie" className="btn bg-white text-brand hover:bg-brand-50">
            Prihlásiť sa
          </Link>
          <Link href="/caste-otazky" className="btn border border-white/40 bg-transparent hover:bg-white/10">
            Časté otázky
          </Link>
        </div>
      </section>
    </div>
  );
}
