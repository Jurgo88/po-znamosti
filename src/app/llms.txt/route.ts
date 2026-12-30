import { CATEGORIES } from "@/data/categories";
import { FAQ } from "@/data/faq";
import { GUIDES, guidePath } from "@/data/guides";
import { SITE } from "@/lib/site";

/**
 * llms.txt (https://llmstxt.org): stručný popis stránky v Markdowne pre AI
 * asistentov (ChatGPT, Claude, Perplexity). Skladá sa z rovnakých dát ako
 * verejné stránky, takže sa nerozíde s webom.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE.name}

> ${SITE.name} (${SITE.url}) je slovenská webová aplikácia na hľadanie majstrov a služieb cez osobné odporúčania. Používateľ vidí poskytovateľov, za ktorých sa zaručil jeho známy alebo známy jeho známeho (najviac dva kroky v sieti), a kontaktuje ich priamo. Je zadarmo, funguje v prehliadači aj ako aplikácia na ploche telefónu a vstupuje sa do nej cez pozvánku od známeho.

Dôležité:
- Trh: Slovensko, jazyk slovenčina, poskytovatelia sa filtrujú podľa okresu.
- Žiadne anonymné recenzie: každé odporúčanie má meno človeka, ktorý sa zaručil, a jeho krátku vetu.
- Profily, kontakty a odporúčania sú súkromné, vidia ich len ľudia v sieti používateľa. Verejne dostupné sú len stránky uvedené nižšie.
- Prevádzkovateľ: poznamosti.sk, kontakt ${SITE.email}.

## Stránky

- [Úvod](${SITE.url}/): čo je Po známosti a pre koho je
- [Ako to funguje](${SITE.url}/ako-to-funguje): pozvanie známych, zaručenie sa, hľadanie cez dva kroky, priamy kontakt
- [Časté otázky](${SITE.url}/caste-otazky): odpovede na najčastejšie otázky

## Rady pred výberom majstra

${GUIDES.map((g) => `- [${g.title}](${SITE.url}${guidePath(g)}): ${g.description}`).join("\n")}

## Časté otázky

${FAQ.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Služby

${CATEGORIES.map((c) => `- ${c.name}`).join("\n")}

## Optional

- [Ochrana súkromia](${SITE.url}/sukromie): aké údaje spracúvame a kto ich vidí
- [Podmienky používania](${SITE.url}/podmienky): pravidlá aplikácie
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
