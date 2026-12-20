# Minolovka (Klasika, Torus, Schrödinger & Čtyři kvadranty)

Webová verze klasického Hledání min z Windows rozšířená o volitelnou velikost pole (**20×20 až 200×200**) a čtyři herní varianty postavené na čisté logice. Celá hra běží v prohlížeči z jediného souboru [`index.html`](index.html).

Hrát se dá na <https://miny.inspiruj.se>. Je to 20. den [AIdventu 2026](https://aidvent.inspiruj.se/).

## Jak hru spustit

Stačí otevřít soubor `index.html` v libovolném moderním prohlížeči (Chrome, Safari, Firefox, Edge). Funguje i bez internetu, styly jsou přímo v souboru. Jen písma se načítají z Google Fonts, offline je nahradí systémová.

- **Levý klik:** odkrýt políčko (klik na již odkryté číslo s odpovídajícím počtem vlaječek okolo odkryje zbylé sousedy)
- **Pravý klik (nebo Ctrl + klik na Macu, nástroj 🚩, dlouhý dotyk):** vlaječka
- **Na mobilu:** tažení prstem posouvá desku, dva prsty přibližují a oddalují
- **Rekordy:** nejlepší čas se ukládá v prohlížeči, zvlášť pro každou variantu, velikost a hustotu min. Čas strávený v menu se nepočítá
- **Mezerník (v režimu Schrödinger):** zapnutí/vypnutí Kvantového žolíka
- **Velké mapy (např. 100×100, 200×200):** posun přes nástroj ✋, prostřední tlačítko myši nebo kliknutím do minimapy; přiblížení přes tlačítka `+` / `−` (případně `Ctrl`/`Cmd` + kolečko)

## Jak jsme při návrhu postupovali

Varianty hry vymyslel Miloš Čermák. Hru napsalo Gemini (model Neon) na jeden zátah, celkem na tři prompty. Kontrolu, opravy a nasazení udělal Claude Code.

1. **První vlna brainstormingu (10 nápadů):** Začali jsme širokým nástřelem deseti originálních mechanik — od dynamických prvků (posouvající se miny, šířící se spory, časová smyčka) až po čistě logické varianty (torus, antiminy, lhář, kvantová superpozice).
2. **Zúžení směru na čistou logiku bez složitých pravidel:** Z první vlny vyplynula klíčová designová podmínka: *nová varianta nesmí hru zbytečně komplikovat* a má stát na férové dedukci, ne na náhodě ani na složitém učení nových pravidel.
3. **Druhá vlna a výběr čtyř variant:** Rozvinuli jsme čistě logické koncepty s „jednovětým pravidlem“ (symetrie, domino miny, jezdcův dosah, okrajové součty, vyvážené kvadranty) a dotáhli autorský nápad na **Kvantového žolíka** pro Schrödingerovu minu. Výsledkem je čtveřice módů, které se vzájemně skvěle doplňují.
4. **Rychlý vibecoding prototyp:** Hru jsme postavili jako jeden HTML/JS soubor bez sestavování optimalizovaný i pro obří plochy.
5. **UX iterace po prvním hraní:** Při testování myší se ukázalo, že automatické tažení levým tlačítkem a citlivý zoom kolečkem způsobují nechtěné „poskakování“ desky (zvlášť na trackpadu či Magic Mouse). Přepnuli jsme proto zobrazení na **pevné dynamické přizpůsobení viditelné části okna**, kde běžné klikání nikdy nehýbe kamerou, a posun/zoom jsou vyhrazeny jen pro vědomé ovládání.

## Proč zrovna tyto čtyři varianty

- **A) Klasika**  
  Slouží jako známý základ a srovnávací standard. Hráč si může okamžitě vyzkoušet tradiční Hledání min v libovolné velikosti od menší 20×20 až po maratonskou 200×200.
- **B) Torus (jedeme dokola)**  
  Pravý okraj plynule navazuje na levý a dolní na horní. Pravidlo se vysvětlí jednou větou a nemění ovládání, ale zásadně přepne prostorové uvažování: zmizí „bezpečné rohy“ a každé políčko má vždy všech 8 sousedů.
- **C) Schrödingerova mina (Kvantový žolík)**  
  Řeší nejznámější frustraci klasického Minesweeperu — situace 50/50, kdy nezbývá než hádat. Místo prostého tipování dává hráči **Kvantového žolíka**: když jsi přesvědčený, že na celé desce už neexistuje 100% jistý tah, aktivuješ žolíka a klikneš na nejisté políčko. Pokud máš pravdu, hra bezpečně vyřeší paradox v tvůj prospěch. Pokud ale někde na ploše jistý logický tah existoval a ty jsi ho přehlédl, hra okamžitě končí a zeleně ti zvýrazní konkrétní políčko, které šlo dopočítat.
- **D) Čtyři kvadranty**  
  Deska je křížem rozdělená na čtyři stejné čtvrtiny, přičemž každá má garantovaně **přesně stejný počet min**. Ze začátku se hraje jako klasika, ale v pokročilé fázi hry přidává elegantní globální dedukci (díky živým počítadlům `SZ | SV | JZ | JV` v horní liště).

## Technická řešení a proč jsme je zvolili

- **HTML5 `<canvas>` + `Uint8Array` místo DOM mřížky:** Pole 200×200 má 40 000 políček, což by v klasickém HTML/DOM výrazně zpomalilo prohlížeč. Díky vykreslování na Canvas s ořezem na viditelnou oblast (*viewport culling*) a uložení stavů v typovaných polích běží hra plynule i v maximální velikosti.
- **Sudé rozměry (20×20 až 200×200 s krokem 2):** Zajišťují, že lze desku vždy rozdělit na čtyři naprosto identické kvadranty a počet min v režimu *Čtyři kvadranty* je vždy přesně dělitelný čtyřmi.
- **Hraniční logický solver pro Schrödingerovu minu:** Aby kontrola „šlo to dopočítat?“ běžela okamžitě i na velkých deskách, solver nepočítá celou mapu, ale jen aktivní hranici (neodkrytá políčka sousedící s odkrytými čísly). Kombinuje iterativní základní eliminaci, párovou redukci podmnožin (např. vzory 1-2-1) a přesný backtracking po nezávislých souvislých komponentách. Při úspěšném žolíku dokáže konzistentně přeskupit miny tak, aby všechna již odkrytá čísla zůstala 100 % pravdivá.
- **Torus pomocné podsvícení:** Při najetí myší na okrajové políčko v režimu Torus se jemně orámují jeho sousedé na protější straně desky, aby se v „nekonečné“ geometrii dobře orientovalo.
- **Syntetizované zvuky (Web Audio API):** Všechny zvukové efekty (odkrytí, kaskáda, vlaječka, kvantový úspěch, výbuch, výhra) se generují přímo v prohlížeči bez nutnosti načítat externí zvukové soubory.
- **Pevné přizpůsobení oknu bez skákání:** Při změně velikosti okna se deska automaticky přepočítá tak, aby vyplnila dostupný prostor. Při automatickém přizpůsobení má políčko nejméně 14 px (ručně jde oddálit až na 10 px) — dokud se mapa vejde, je zcela statická; u obřích map (100×100, 200×200) se automaticky zobrazí minimapa v pravém dolním rohu.

## Nasazení

Repozitář je napojený na Netlify: každý push do větve `main` web znovu nasadí. Nic se nesestavuje, publikuje se kořenová složka.

Vzhled používá třídy Tailwind CSS, ze kterých je v `index.html` vložený jen hotový výsledek. Když při úpravě přibude nová třída, spusť `node styly.mjs` (potřebuje Node.js a internet) a styly se vygenerují znovu.
