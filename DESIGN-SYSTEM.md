# FSG — Design System (web)

Vychází z FSG Brand Guidelines v1.0 (návrh). Všechny hodnoty jsou centrálně v `src/styles/tokens.css`.

## Kreativní koncept: Kontinuita

**Quiet confidence. Editorial design. Institutional trust.**
Jeden motiv — originální symbol tří listů — nese celý vizuální příběh. Neexistují dekorace, které by symbol nahrazovaly; zbytek práce dělá typografie, měřítko a fotografie.

Dramaturgie stránky (po refinementu 10. 12. 2026): zelená je nosná plocha a udává rytmus — tmavý vstup, tmavý střed, tmavé zakončení; mezi nimi světlý editorial.

```
Ivory header → FOREST HERO → Ivory: Co je FSG → Ivory: Vize (foto 8/12, zelený blok přerůstá do…)
→ FOREST: Principy → Ivory: Společnosti → Ivory: Výhody → FOREST pás: Zázemí
→ Ivory: Pro majitele (portrét 5/12 + text 7/12) → FOREST: Kontakt + patička (jedna plocha)
```

Vazby mezi sekcemi: textový blok Vize stojí na zelené ploše Principů (jedna plocha, dvě sekce); kontakt a patička sdílejí jednu zelenou plochu, oddělenou jen funkční 1px linkou.

## Signature element

`src/components/common/SignatureElement.astro`

- Originální symbol v monumentálním měřítku, přesahuje pravý a spodní okraj viewportu.
- **Dvě vrstvy:** *ozvěna* — tentýž symbol, větší, posunutý, tónově Forest-on-Forest (to, co bylo); *obraz* — silueta symbolu jako maska, v níž je fotografie (to, co z toho vyrůstá).
- **Pohyb:** jediný vstupní moment (obraz vyroste z 94 %, ozvěna se objeví) a jemná vazba na scroll v rámci hero: ozvěna se pomalu zvětšuje, fotografie se v masce posouvá. Bez JS / s `prefers-reduced-motion` je to statická kompozice.
- **Použití na stránce (max. 3):** 1) hero, 2) velkoformátový logotyp v patičce (zatím max. 704 px — trasa z rastru by při větším zvětšení ukázala nepřesnosti; s originálním vektorem lze `max-width` zrušit), 3) tónový výřez v mobilním menu. Tónová ozvěna v Pro majitele byla odstraněna (sekce je nyní světlá a symbol by se stal watermarkem).
- **Mimo web:** vrstvy jsou jen CSS maska + plocha → stejný princip lze použít na sociální sítě (symbol-okno s fotografií), titulní slidy prezentací, obálky dokumentů. OG obrázek (`public/og-image.png`) už pracuje s tónovým výřezem.
- Výměna za originální vektor: nahradit `src/assets/brand/fsg-symbol.svg` a spustit `npm run brand`.

## Barvy

| Token | HEX | Použití |
|---|---|---|
| `--color-forest` | #193D36 | hero, Pro majitele, primární CTA |
| `--color-ivory` | #F4F1E9 | hlavní pozadí, text na Forest |
| `--color-stone` | #E5E1D7 | Principy, Zázemí, footer |
| `--color-ink` | #202B27 | text |
| `--color-slate` | #58655E | sekundární text (5,6:1 na Ivory) |
| `--color-sage` | #A9B8A5 | podpůrná — otázky v Pro majitele (6,4:1 na Forest), plocha značky |
| `--color-bronze` | #806143 | jen funkční 1px linky: pole formuláře, oddělovače seznamu výhod, patička, focus ring |
| `--color-forest-tone` | #20483F | **není nová barva** — odebráno z brandového patternu (manuál s. 01, 07); jen pro Forest-on-Forest |
| `--color-forest-tone-2` | #28564A | dtto (pozadí panelu patternu na obálce manuálu) |
| `--color-error` | #8A3A2A | jen chybové stavy formuláře (6,9:1 na Ivory); funkční, ne brandová |

Žádné gradienty, stíny, glow ani glassmorphism.

## Typografie

- **Source Serif 4** (variabilní, s osou `opsz` — ve velkých stupních se automaticky použije display řez) — nadpisy, otázky, lead „Co je FSG“.
- **Manrope** (variabilní 400/500/600) — text, UI, popisky.
- Quinn Display jen v logu (logo je křivky, font se nenačítá).
- Lokální WOFF2, jen subsety latin + latin-ext (čeština i slovenština: ČŘŽÝÁÍÉĚŮÚŤĎŇ / ĽĹŔÔÄ), `font-display: swap`, metricky laděné fallbacky.

| Role | Token | Rozsah (320 → 1440+) | Brand ref. |
|---|---|---|---|
| Monument (hero H1) | `--fs-monument` | 50 → 116 px, lh 0,98 | — |
| Display | `--fs-display` | 42 → 88 px, lh 1,02 | 76/84 |
| Headline | `--fs-headline` | 34 → 60 px, lh 1,1 | 48/53 |
| Title | `--fs-title` | 24 → 30 px | 28/31 |
| Lead | `--fs-lead` | 19 → 22 px, lh 1,55 | 22/34 |
| Body | `--fs-body` | 17 → 18 px, lh 1,67 | 18/30 |
| Label / Caption | `--fs-label` | 14 px | 14/20, 14/22 |

Zalomení klíčových nadpisů je autorské (`.t-lines` — každý řádek je samostatný blok). Hero: druhá věta je odsazená o 0,62 em — pohyb vpřed, kontinuita. Měřítko řádku textu `--measure` 34 rem (~65 znaků).

## Layout a spacing

- Kontejner 1440 px + boční padding `--gutter` 20 → 96 px.
- Grid 4 / 8 / 12 sloupců (`--grid-columns`), mezera 16 → 32 px.
- Rytmus sekcí záměrně nestejný: `--section-grand` (88 → 180), `--section-regular` (72 → 144), `--section-compact` (48 → 80).
- Fotografie u Vize a portrét u Pro majitele přesahují kontejner až k okraji viewportu.

## Komponenty

| Komponenta | Varianty |
|---|---|
| `Button` | `primary` (Forest), `inverted` (Ivory na Forest), `secondary` (1px obrys). Radius 4 px, min. výška 52 px. |
| `.link` | textový odkaz s podtržením 1px (45 % → 100 % na hover) |
| Navigační odkaz | podtržení vyroste zleva na hover |
| Input / Textarea | 1px bronzová linka, radius 4 px, min. výška 56 px, chyba = 2px linka + text pod polem |
| Mobilní menu | celostránková Forest plocha, velký serif, otevírá se clip-path oponou, Esc zavírá, focus trap |
| `Logo` | horizontal / symbol × forest / ivory |

**Pracovní minimální velikost loga** (není schválené pravidlo): horizontální logo 120 px šířky na obrazovce, samostatný symbol 20 px. Header používá 152–188 px.

## Motion

| Moment | Kde | Technika |
|---|---|---|
| Signature | Hero | CSS keyframes (1,8 s, jednou) + scroll proměnná `--sig-p` (rAF, pasivní listener, jen když je hero vidět) |
| Editorial reveal | Vize | clip-path „závěrka“ zleva doprava + doznění měřítka fotky |
| For Owners transition | Pro majitele | portrét vyjede zdola jako opona |

Reveal Vize 1200 ms a portrétu 1300 ms s easingem cubic-bezier(0.22, 1, 0.36, 1); hover 160–240 ms; menu `--ease-reveal`. Text se nikdy neanimuje; obsah je vždy hned čitelný.
**GSAP nebyl použit** — tři momenty pokryje CSS + ~1 kB JS a nepřidávají se tak desítky kB do bundlu.

## Přístupnost

Skip link, jeden H1, sémantické `dl` pro principy a výhody, viditelné focus stavy (bronzová / ivory na tmavých plochách), dotykové cíle ≥ 44 px, `aria-live` stav formuláře, `aria-invalid` + `aria-describedby` u chyb, `prefers-reduced-motion` vypíná veškerý pohyb. Dekorativní symboly jsou `aria-hidden`.

## Anti-AI audit (provedeno po 2. iteraci)

| Kontrola | Stav |
|---|---|
| Eyebrows, uppercase labely sekcí, číslování sekcí | žádné |
| Dekorativní linky pod nadpisy, barevné tečky, badge | žádné (1px linky jen funkčně: seznam výhod, formulář, patička) |
| Pill buttons, floating navbar, glassmorphism, gradienty, stíny | žádné |
| Ikony v kruzích, Lucide dekorace, šipky | žádné ikony vůbec (jediný „glyf“ je hamburger → křížek) |
| Bento / tři karty s ikonou | ne; Společnosti jsou jediná modulární výjimka (barevné plochy bez borderu, prostřední posunutá) |
| Falešné statistiky, reference, social proof | žádné |
| Fade-in-up na všem, custom cursor, loader | ne; 3 autorské momenty |
| Opakující se layout | každá sekce má vlastní kompozici: asymetrický odstup (Co je FSG), full-bleed foto + text u spodní hrany (Vize), 4 sloupce / run-in manifest na mobilu (Principy), portfolio plochy (Společnosti), sticky nadpis + definice (Výhody), kompaktní pruh (Zázemí), split s full-bleed portrétem (Pro majitele), sticky nadpis + formulář (Kontakt) |
| Slovo v jiné barvě v nadpisu | ne |
| Tečky na konci nadpisů | odstraněny; tečky zůstávají jen v brandovém claimu |
| Jednopísmenné předložky a spojky na konci řádku | ošetřeno automaticky (`typeset()` v `src/data/content.ts`, nezlomitelná mezera) |
| Vymyšlené barvy značek společností | odstraněny; jednotné Stone pole pro logo |

Zbývající slabiny: viz CONTENT-REVIEW.md a ASSETS.md (ilustrační fotky, placeholder společností a HardWood loga snižují dojem hotové prezentace — to vyřeší jen skutečné podklady).
