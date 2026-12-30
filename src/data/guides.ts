/**
 * Verejné stránky „ako nájsť…“ na /sluzby/[slug]. Z týchto dát sa skladá aj
 * rozcestník /sluzby, sitemap.xml a llms.txt.
 *
 * Zásady pre texty:
 * - žiadne vymyslené ceny, štatistiky ani referencie,
 * - žiadne čísla paragrafov a zákonné lehoty reklamácií: od 1. 7. 2027 platí
 *   nový Občiansky zákonník (260/2026 Z. z.) a texty by zastarali,
 * - každá stránka musí mať vlastný obsah, nie šablónu s vymeneným remeslom.
 */
export type Guide = {
  slug: string;
  /** Krátky názov do zoznamov a omrvinkovej navigácie. */
  name: string;
  /** Posledný článok ukážkovej reťaze: Ty – známy – … */
  chainEnd: string;
  title: string;
  metaTitle: string;
  description: string;
  /** Priama odpoveď na otázku z nadpisu. */
  intro: string;
  /** Jedna veta do rozcestníka. */
  teaser: string;
  prepare: string[];
  questions: { q: string; why: string }[];
  /** Časť, ktorá je pre dané remeslo špecifická. */
  special: { title: string; paragraphs: string[] };
  price: string;
  warnings: string[];
  askFriend: string[];
  /** Dátum poslednej zmeny textu (sitemap a štruktúrované dáta). */
  updated: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "elektrikar",
    name: "Elektrikár",
    chainEnd: "elektrikár",
    title: "Ako nájsť spoľahlivého elektrikára",
    metaTitle: "Ako nájsť spoľahlivého elektrikára: na čo sa pýtať",
    description:
      "Aké osvedčenie má mať elektrikár, čo sa ho opýtať pred začatím prác, kedy žiadať revíznu správu a podľa čoho spoznáš, že radšej treba hľadať ďalej.",
    intro:
      "Spoľahlivý elektrikár ti bez okolkov ukáže osvedčenie o odbornej spôsobilosti, pred cenou si pozrie rozvody a povie, kto po práci urobí revíziu. Najrýchlejšie ho nájdeš cez niekoho, komu už doma robil a kto ti povie, ako to dopadlo.",
    teaser: "Osvedčenie, revízna správa a čo si ujasniť skôr, než sa začne sekať do stien.",
    prepare: [
      "Odfoť rozvádzač (skriňu s ističmi) zatvorený aj otvorený. Kryt pod dvierkami neodskrutkúvaj.",
      "Zisti, z ktorého obdobia sú rozvody a či sa už niektorá časť menila. V starších bytoch bývajú hliníkové vodiče.",
      "Spíš si, čo má v miestnostiach pribudnúť: zásuvky, svetlá, varná doska, klimatizácia, nabíjačka auta.",
      "Ak ide o poruchu, zapíš si, kedy vypadáva istič a čo bolo vtedy zapnuté.",
    ],
    questions: [
      {
        q: "Aké máš osvedčenie a na aký rozsah?",
        why: "Samostatne má pracovať aspoň samostatný elektrotechnik. V osvedčení podľa vyhlášky č. 508/2009 Z. z. ho nájdeš pod § 22, vyššie stupne sú § 23 a § 24.",
      },
      {
        q: "Kto urobí revíziu a je v cene?",
        why: "Odbornú prehliadku a skúšku robí revízny technik. Môže to byť iný človek než ten, kto ťahal káble, preto si dohodni, kto ho zavolá a zaplatí.",
      },
      {
        q: "Dostanem nákres alebo fotky rozvodov?",
        why: "Fotky stien pred zakrytím ti ušetria navŕtaný kábel, keď budeš o rok vešať poličku.",
      },
      {
        q: "Kto zapraví drážky v stenách?",
        why: "Elektrikár často skončí pri zasadrovaní krabíc. Zvyšok potom čaká na murára alebo maliara a niekto ho musí objednať.",
      },
    ],
    special: {
      title: "Osvedčenie a revízna správa",
      paragraphs: [
        "Pri elektrine nestačí šikovnosť. Pýtať si osvedčenie nie je nezdvorilé, dobrý elektrikár je na to zvyknutý. Pozri si meno, rozsah a to, či má za sebou pravidelnú aktualizačnú prípravu, ktorá sa opakuje každých päť rokov.",
        "Pri nových rozvodoch a väčšej rekonštrukcii chci na konci správu o odbornej prehliadke a skúške, ľudovo revíznu správu. Odlož si ju. Môže ju chcieť vidieť poisťovňa po škode aj kupujúci pri predaji bytu.",
      ],
    },
    price:
      "Cenu ovplyvňuje počet vývodov, materiál stien, stav rozvádzača a to, či sa v byte počas prác býva. Pri rekonštrukcii chci rozpočet rozdelený na prácu, materiál a revíziu. Pri poruche sa vopred opýtaj na výjazd a hodinovú sadzbu.",
    warnings: [
      "Na otázku o osvedčení odpovie, že ho nikto nikdy nechcel.",
      "Navrhne vymeniť istič za silnejší bez toho, aby pozrel, aký kábel je za ním.",
      "Dá konečnú cenu celej rekonštrukcie cez telefón, bez obhliadky.",
      "O revízii povie, že je to zbytočný papier.",
    ],
    askFriend: [
      "Čo presne ti robil a ako dlho to už funguje bez problémov?",
      "Dostal si po práci revíznu správu?",
      "Prišiel by aj na malú opravu, alebo berie len väčšie zákazky?",
    ],
    updated: "2026-12-30",
  },
  {
    slug: "instalater",
    name: "Inštalatér a kúrenár",
    chainEnd: "inštalatér",
    title: "Ako nájsť dobrého inštalatéra a kúrenára",
    metaTitle: "Ako nájsť dobrého inštalatéra: voda, kúrenie, plyn",
    description:
      "Čo mať pripravené na haváriu vody, čo sa opýtať inštalatéra pred rekonštrukciou kúpeľne, prečo žiadať tlakovú skúšku a aké doklady treba pri plyne.",
    intro:
      "Dobrého inštalatéra si nájdi skôr, než ho budeš potrebovať. Pri prasknutej rúrke nie je čas porovnávať, preto sa známych opýtaj už teraz a číslo si ulož. Pri plánovanej práci chci obhliadku, tlakovú skúšku pred zakrytím rozvodov a jasno v tom, či rieši aj plyn.",
    teaser: "Havária, nová kúpeľňa aj plynový kotol: tri situácie, v ktorých sa pýtaš na iné veci.",
    prepare: [
      "Nájdi hlavný uzáver vody a vyskúšaj, či sa dá zavrieť. V bytovke zisti, kde je uzáver stúpačky.",
      "Odfoť miesto úniku, sifón alebo typový štítok kotla. Podľa fotky sa často dá priniesť správny diel na prvýkrát.",
      "Pri kúpeľni si vopred vyber aspoň typ batérií, sprchy a WC. Podmietkové sa pripravujú inak než nástenné.",
      "V bytovom dome sa správcu opýtaj, čo je spoločné potrubie a kto smie vypustiť stúpačku.",
    ],
    questions: [
      {
        q: "Robíš vodu, kúrenie aj plyn, alebo len niečo z toho?",
        why: "Kto vymení batériu, nemusí mať oprávnenie zasahovať do plynu. Pri kotle môžeš potrebovať ešte servisného technika od výrobcu.",
      },
      {
        q: "Urobíš tlakovú skúšku skôr, než sa rúrky zakryjú?",
        why: "Netesný spoj sa pred obložením opraví za chvíľu. Po obložení to znamená rozbitú stenu. Buď pri skúške alebo si vypýtaj fotku tlakomera na začiatku a na konci.",
      },
      {
        q: "Aký materiál použiješ a prečo?",
        why: "Meď, plasthliník aj plast majú svoje miesto. Dôležité je, že ti vie vysvetliť, prečo sa hodí práve k tebe a ako ho napojí na staré rozvody.",
      },
      {
        q: "Budú uzávery a spoje prístupné?",
        why: "Revízne dvierka nie sú ozdoba, ale bez nich sa k uzáveru za obkladom nedostaneš.",
      },
    ],
    special: {
      title: "Keď ide o plyn",
      paragraphs: [
        "Do plynových rozvodov nemá zasahovať nikto bez dokladu o odbornej spôsobilosti na plynové zariadenia. Vypýtaj si ho a pozri, na aký druh zariadenia platí. Po montáži alebo zmene rozvodu má plyn skontrolovať revízny technik a ty si máš nechať správu.",
        "Pri novom kotle sa opýtaj, kto ho uvedie do prevádzky. Výrobcovia často viažu záruku na autorizovaného technika a na pravidelný servis. Ak cítiš plyn, nezapínaj svetlo ani spotrebiče, zavri uzáver, vyvetraj, odíď von a volaj plynárenskú poruchovú linku 0850 111 727 alebo 112.",
      ],
    },
    price:
      "Pri havárii platíš najmä za príchod a čas, večer a cez víkend viac. Ešte v telefóne sa opýtaj na cenu výjazdu, hodinovú sadzbu a najkratší účtovaný čas. Pri kúpeľni chci rozpočet s počtom vývodov a oddelenou cenou sanity, aby sa dal porovnať.",
    warnings: [
      "Pri havárii odmietne povedať aspoň cenu výjazdu a hodiny.",
      "Chce rozvody zakryť hneď, lebo sa ponáhľajú obkladači.",
      "S plynom ti pomôže „popri tom“, ale doklad nemá pri sebe ani neskôr.",
      "Každý problém rieši výmenou celého zariadenia a starý diel ti neukáže.",
    ],
    askFriend: [
      "Zdvihol telefón, keď niečo tieklo, alebo sa ozval až o týždeň?",
      "Vrátil sa, keď bolo treba niečo dotiahnuť?",
      "Ako po ňom vyzerala kúpeľňa v deň odchodu?",
    ],
    updated: "2026-12-30",
  },
  {
    slug: "stolar",
    name: "Stolár a nábytok na mieru",
    chainEnd: "stolár",
    title: "Ako nájsť stolára na kuchyňu a nábytok na mieru",
    metaTitle: "Ako nájsť stolára na kuchyňu a nábytok na mieru",
    description:
      "Ako si vybrať stolára na kuchyňu či vstavanú skriňu: čo má byť v ponuke, ako rozdeliť zálohu, kedy zamerať a čo sa opýtať známeho, ktorý ho odporúča.",
    intro:
      "Dobrého stolára spoznáš najlepšie na nábytku, ktorý sa už pár rokov používa. Pozri si kuchyňu u známeho, otvor zásuvky a opýtaj sa, či bola hotová v dohodnutom termíne. Potom chci ponuku, v ktorej je napísaný materiál, kovanie a termín, nie iba celková suma.",
    teaser: "Čo má byť v ponuke na kuchyňu, ako rozdeliť zálohu a kedy sa má naozaj merať.",
    prepare: [
      "Zmeraj miestnosť aspoň približne a na nákres vyznač okná, dvere, radiátor, vodu, odpad a zásuvky.",
      "Vyber si spotrebiče skôr, než sa začne vyrábať. Vstavaná rúra a chladnička určujú rozmery skriniek.",
      "Ulož si dva až tri obrázky a pri každom napíš, čo sa ti na ňom páči. Obrázok bez vysvetlenia vie zviesť.",
      "Povedz rozpočet, do ktorého sa chceš zmestiť. Stolár podľa neho navrhne iný materiál, nie horšiu prácu.",
    ],
    questions: [
      {
        q: "Môžem vidieť niečo, čo si robil pred dvoma či tromi rokmi?",
        why: "Nová kuchyňa vyzerá dobre takmer vždy. Až časom sa ukáže, či držia hrany, nenapúča doska pri dreze a dvierka sedia.",
      },
      {
        q: "Aký materiál, hrany a kovanie sú v cene?",
        why: "Lamino, dyha, lakovaná MDF a masív sú úplne iné ceny aj životnosť. Pri kovaní chci značku a typ, lebo pánty a výsuvy sa opotrebujú prvé.",
      },
      {
        q: "Kto príde zamerať a kedy?",
        why: "Presné meranie má zmysel až po omietkach, obkladoch a podlahe. Ak meria stolár, zodpovedá za rozmery on.",
      },
      {
        q: "Čo všetko patrí do montáže?",
        why: "Vyrezanie otvoru na drez, zapojenie spotrebičov, lišty, odvoz obalov. Každá z týchto vecí vie skončiť ako „to už nie je moje“.",
      },
    ],
    special: {
      title: "Záloha a termín",
      paragraphs: [
        "Pri nábytku na mieru je záloha bežná, stolár z nej kupuje materiál, ktorý inému zákazníkovi nepredá. Rozumné je rozdeliť platbu na časti: niečo pri objednávke, niečo pri dodaní a zvyšok až po montáži a odstránení nedorobkov.",
        "Do objednávky patrí nákres s rozmermi, zoznam materiálu a kovania, cena, termín montáže a to, čo sa stane, ak sa termín posunie. Stačí aj podpísaná jedna strana alebo potvrdený e-mail. Počítaj s tým, že žiadaný stolár má plno na týždne až mesiace dopredu a povie ti to rovno.",
      ],
    },
    price:
      "Najviac rozhoduje materiál dvierok, pracovná doska, počet zásuviek a kovanie. Zásuvky sú drahšie než police, no pracuje sa s nimi lepšie. Dve ponuky porovnávaj len vtedy, keď majú rovnaký materiál aj kovanie. Inak porovnávaš dve rôzne kuchyne.",
    warnings: [
      "Chce celú sumu vopred.",
      "V ponuke je iba „kuchynská linka na mieru“ a jedno číslo.",
      "Začne vyrábať podľa tvojho náčrtu, bez vlastného merania.",
      "Termín sľúbi obratom, ale nechce ho napísať.",
    ],
    askFriend: [
      "Môžem sa prísť pozrieť a pootvárať skrinky?",
      "O koľko sa posunul termín a dal ti o tom vedieť sám?",
      "Sedela konečná cena s tou, na ktorej ste sa dohodli?",
    ],
    updated: "2026-12-30",
  },
  {
    slug: "maliar",
    name: "Maliar a natierač",
    chainEnd: "maliar",
    title: "Ako nájsť maliara, po ktorom nebudeš upratovať týždeň",
    metaTitle: "Ako nájsť dobrého maliara na byt: na čo sa pýtať",
    description:
      "Čo má byť v cene maľovania bytu, čo sa maliara opýtať na penetráciu, stierky a zakrývanie, ako pripraviť byt a ako skontrolovať steny pred zaplatením.",
    intro:
      "Dobrý maliar strávi viac času prípravou než samotným maľovaním: zakrýva, tmelí, brúsi a penetruje. Preto sa známych nepýtaj len na to, či sú steny pekné, ale aj ako vyzeral byt, keď maliar odišiel. V ponuke chci mať napísané, čo všetko príprava zahŕňa.",
    teaser: "Čo patrí k príprave stien, za aký meter sa platí a ako skontrolovať steny pred zaplatením.",
    prepare: [
      "Spočítaj miestnosti a odfoť problémové miesta: praskliny, fľaky po vode, odlupujúcu sa farbu, plesne.",
      "Rozhodni, či sa maľuje aj strop a či sa mení farba. Prekryť tmavú stenu bielou znamená vrstvu navyše.",
      "Povedz, či bude byt prázdny alebo zariadený. Presúvanie a zakrývanie nábytku je tiež práca.",
      "Poličky, závesy a kryty zásuviek zlož vopred, alebo sa dohodni, že to urobí maliar.",
    ],
    questions: [
      {
        q: "Čo urobíš so stenami pred prvým náterom?",
        why: "Chceš počuť o oškrabaní starých vrstiev, vyspravení prasklín, brúsení a penetrácii. Bez toho sa aj drahá farba môže odlupovať.",
      },
      {
        q: "Koľko vrstiev je v cene a akou farbou?",
        why: "Do kuchyne a detskej izby sa hodí umývateľná farba, do spálne stačí obyčajná. Nech je v ponuke konkrétny výrobok, nie iba „kvalitná biela“.",
      },
      {
        q: "Ako zakryješ podlahu, okná a nábytok?",
        why: "Podľa odpovede spoznáš, ako pracuje. Fólia na nábytok, pevná krytina na podlahu a páska na rámoch majú byť samozrejmosť.",
      },
      {
        q: "Je v cene aj upratanie a odvoz odpadu?",
        why: "Jemný prach po brúsení stierky je všade. Ujasnite si, či byt preberáš pozametaný, alebo čistý.",
      },
    ],
    special: {
      title: "Ako skontrolovať maľovku",
      paragraphs: [
        "Steny si pozri za denného svetla, keď sú úplne suché. Postav sa bokom k stene, svetlo od okna ukáže pásy po valčeku, zle prebrúsené miesta aj škvrny. Pozri hrany pri strope, okolie zásuviek a miesta za radiátormi.",
        "Pri fľakoch od vody a plesni treba najprv nájsť príčinu. Kto ich iba pretrie, vyrieši to na pár mesiacov. Odlož si názov a odtieň farby aj zvyšok v uzavretej nádobe, zíde sa na opravy po sťahovaní nábytku.",
      ],
    },
    price:
      "Pri cene za meter štvorcový sa vždy opýtaj, čo je meter: podlahy, alebo maľovanej steny. To isté číslo môže znamenať niekoľkonásobne inú sumu. Zvlášť sa zvyknú počítať stierky, škrabanie starých náterov, vysoké stropy a farba.",
    warnings: [
      "O príprave stien povie iba „to sa pretrie“.",
      "Nevie povedať, či cena platí za meter podlahy alebo steny.",
      "Pleseň chce prekryť farbou bez otázky, odkiaľ sa berie vlhkosť.",
      "Začne maľovať v zariadenej izbe bez zakrytia nábytku.",
    ],
    askFriend: [
      "Ako vyzeral byt v deň, keď maliar skončil?",
      "Ako vyzerajú steny teraz, neodlupuje sa niečo?",
      "Držal sa dohodnutých dní, alebo odbiehal na iné zákazky?",
    ],
    updated: "2026-12-30",
  },
  {
    slug: "obkladac",
    name: "Obklady a dlažby",
    chainEnd: "obkladač",
    title: "Ako nájsť obkladača do kúpeľne",
    metaTitle: "Ako nájsť dobrého obkladača do kúpeľne",
    description:
      "Čo sa opýtať obkladača pred rekonštrukciou kúpeľne: hydroizolácia, kladačský plán, spády, rezanie hrán a poradie remesiel. Aj podľa čoho spoznáš chyby.",
    intro:
      "Pri obkladačovi rozhoduje to, čo po dokončení nevidno: rovný podklad, hydroizolácia a správny spád v sprche. Hľadaj preto niekoho, koho kúpeľňu už známy pár rokov používa, a pred začiatkom si prejdite kladačský plán, teda kde budú celé kusy a kde rezané.",
    teaser: "Hydroizolácia, spády a kladačský plán: veci, ktoré sa po zaškárovaní už neopravia.",
    prepare: [
      "Vyber obklad skôr, než si dohodneš cenu. Veľký formát, mozaika a prírodný kameň sa kladú inak a inak dlho.",
      "Zmeraj plochy a priprav si polohu sprchy, vane, WC, umývadla a výklenkov.",
      "Materiál objednaj s rezervou na rezanie a rozbité kusy. O koľko viac, povie obkladač podľa formátu a vzoru.",
      "Pri dodaní skontroluj, či majú všetky krabice rovnakú šaržu a odtieň.",
    ],
    questions: [
      {
        q: "Ako urobíš hydroizoláciu v sprche a pri vani?",
        why: "Obklad a škára samy vodu nezastavia. Chceš počuť o izolačnom nátere alebo fólii, páskach v rohoch a manžetách okolo vývodov.",
      },
      {
        q: "Prejdeme si kladačský plán?",
        why: "Rozhodne sa v ňom, kde sa začne, kam vyjdú úzke rezané kusy a či škáry na stene nadviažu na podlahu. Na papieri je zmena zadarmo.",
      },
      {
        q: "Ako ukončíš vonkajšie rohy?",
        why: "Lišta, alebo hrany zrezané na 45 stupňov. Zrezané rohy vyzerajú čisto, sú však prácnejšie a krehkejšie. Obe možnosti sú v poriadku, len majú inú cenu.",
      },
      {
        q: "Kto vyrovná steny a podlahu?",
        why: "Na krivú stenu sa rovno obkladať nedá. Ak vyrovnanie nie je v ponuke, objaví sa ako práca navyše.",
      },
    ],
    special: {
      title: "Kto príde pred ním a kto po ňom",
      paragraphs: [
        "Obkladač prichádza, keď sú hotové rozvody vody, odpadu a elektriny, inštalatér má za sebou tlakovú skúšku a podklad je suchý a rovný. Po ňom sa montuje sanita, sprchová zástena a svetlá. Ak majstri na seba nadväzujú a poznajú sa, ubudne dohadovania, kto čo pokazil.",
        "Hydroizoláciu si odfoť skôr, než ju zakryje obklad. Po dokončení polej podlahu v sprche a sleduj, či voda odteká do vpustu a nestojí v rohu. Poklop dlaždice, dutý zvuk môže znamenať, že pod nimi chýba lepidlo. V rohoch má byť pružný tmel, nie tvrdá škárovacia hmota.",
      ],
    },
    price:
      "Cena za meter štvorcový platí pre bežný formát na rovnej stene. Zvlášť sa zvyknú účtovať výklenky, otvory, rohy, mozaika, veľké formáty, vyrovnanie podkladu a búranie starého obkladu. Malá kúpeľňa preto môže vyjsť na meter drahšie než veľká podlaha v obývačke.",
    warnings: [
      "Tvrdí, že pod dobrý obklad hydroizoláciu netreba.",
      "Chce lepiť na starý obklad a neoverí, či drží.",
      "Nepýta sa na formát obkladu, kým dá cenu.",
      "Nemá fotky vlastnej práce zblízka, iba celé kúpeľne z diaľky.",
    ],
    askFriend: [
      "Odteká voda v sprche, ako má, a nepraskajú škáry?",
      "Upozornil ťa na problém sám, alebo si naň prišiel až ty?",
      "Dohodol sa s inštalatérom, alebo si to musel riešiť ty?",
    ],
    updated: "2026-12-30",
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidePath = (g: Guide) => `/sluzby/${g.slug}`;
/** Najnovšia zmena spomedzi stránok, pre rozcestník. */
export const GUIDES_UPDATED = GUIDES.map((g) => g.updated).sort().at(-1)!;
