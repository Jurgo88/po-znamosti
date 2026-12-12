/**
 * Časté otázky. Zobrazujú sa na /caste-otazky a idú aj do štruktúrovaných dát
 * (FAQPage) a llms.txt, preto odpovede píšeme ako celé, samostatné vety.
 */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Čo je Po známosti?",
    a: "Po známosti je slovenská webová aplikácia na hľadanie majstrov a služieb cez ľudí, ktorých poznáš. Namiesto anonymných recenzií vidíš, ktorý tvoj známy sa za poskytovateľa zaručil a ako ste spolu prepojení.",
  },
  {
    q: "Ako nájdem overeného majstra cez známych?",
    a: "Vyberieš službu, napríklad stolára alebo elektrikára, a okres. Aplikácia ti ukáže ľudí, za ktorých sa zaručil niekto z tvojej siete, a celú cestu k nim: ty, tvoj známy a poskytovateľ. Potom sa mu ozveš priamo.",
  },
  {
    q: "Ako ďaleko v sieti hľadanie siaha?",
    a: "Najviac cez jedného známeho. Vidíš odporúčania od svojich priamych známych a od ich známych. Ďalej už nie, lebo dôvera cez cudzích ľudí rýchlo slabne.",
  },
  {
    q: "Čo znamená zaručiť sa za niekoho?",
    a: "Zaručiť sa môžeš za človeka, ktorého prácu poznáš z vlastnej skúsenosti a za ktorým si stojíš. K odporúčaniu pripíšeš krátku vetu, napríklad čo pre teba robil. Tvoje meno je pri odporúčaní vidieť, preto má váhu.",
  },
  {
    q: "Môžem odporučiť majstra, ktorý ešte nemá účet?",
    a: "Áno. Zadáš jeho meno a službu a pošleš mu pozvánku. Keď ju prijme, odporúčanie sa pripojí k jeho profilu.",
  },
  {
    q: "Ako sa do Po známosti dostanem?",
    a: "Cez pozvánku od niekoho, kto ťa pozná. Verejná registrácia nie je, aby v sieti boli len ľudia, ktorých niekto naozaj pozná. Pozvánka je jednorazová a platí 30 dní.",
  },
  {
    q: "Ako kontaktujem poskytovateľa služby?",
    a: "Priamo. Pošleš mu správu cez formulár a príde mu e-mailom, alebo mu zavoláš, ak zverejnil telefón. Tvoj známy nemusí nič sprostredkovať.",
  },
  {
    q: "Koľko to stojí?",
    a: "Nič. Po známosti je v testovacej verzii a je zadarmo pre ľudí, ktorí hľadajú, aj pre poskytovateľov služieb.",
  },
  {
    q: "Kto vidí môj profil a kontakty?",
    a: "Len ľudia v tvojej sieti, teda známi a známi tvojich známych. Profily, kontakty a odporúčania nie sú verejné a vyhľadávače ich neindexujú. E-mail nikomu neukazujeme a telefón len vtedy, ak si ho sám zapol.",
  },
  {
    q: "Aké služby tu nájdem?",
    a: "Remeslá a opravy (stolár, elektrikár, inštalatér, maliar, obklady, strechy), služby pre domácnosť (upratovanie, sťahovanie, záhrada), autoservis, IT pomoc a weby, účtovníctvo, právne služby, doučovanie, fotografov, kaderníctvo a ďalšie, spolu vyše 30 oblastí.",
  },
  {
    q: "Funguje to v celom Slovensku?",
    a: "Áno. Poskytovateľov vidíš podľa okresu, takže nájdeš majstra v Bratislave, Žiline, Košiciach aj v menšom meste, ak ho niekto z tvojej siete pozná.",
  },
  {
    q: "Dá sa Po známosti používať v mobile?",
    a: "Áno. Je to webová aplikácia, ktorá funguje v prehliadači a dá sa pridať na plochu telefónu ako aplikácia, na Androide aj na iPhone.",
  },
  {
    q: "Ako zmažem svoj účet?",
    a: "V sekcii Profil jedným tlačidlom. Zmažeme tvoj profil, sieť, odporúčania aj správy.",
  },
];
