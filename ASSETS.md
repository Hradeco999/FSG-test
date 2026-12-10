# Evidence assetů

## Použité

| Asset | Soubor | Zdroj | Licence / status |
|---|---|---|---|
| Logo horizontální (Forest, Ivory) | `public/logos/fsg-logo-horizontal-*.svg` | **Vektorová trasa** z rastru `01 Cover.png` (brand manuál, 1600 px), potrace, `scripts/trace-logo.mjs` | Pracovní. Manuál uvádí, že loga V1 jsou prozatímní a „dodána jako křivky“ — originální vektor ve složce není. **Nahradit originálem.** Trasa je při velikosti v hlavičce věrná, při velkém zvětšení má drobné nepravidelnosti hran písma. |
| Symbol (Forest, Ivory, maska) | `public/logos/fsg-symbol-*.svg`, `public/brand/fsg-symbol-mask.svg`, `src/assets/brand/fsg-symbol.svg` | dtto | Pracovní, nahradit originálem → `npm run brand` vygeneruje vše znovu |
| Favicon, apple-touch-icon, OG obrázek | `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og-image.png` | generováno z trasy (`scripts/brand-variants.mjs`) | Pracovní |
| Source Serif 4 | `public/fonts/source-serif-4-*.woff2` | Adobe / Google Fonts přes @fontsource | SIL OFL 1.1 (`public/fonts/OFL-SourceSerif4.txt`) |
| Manrope | `public/fonts/manrope-*.woff2` | Google Fonts přes @fontsource | SIL OFL 1.1 (`public/fonts/OFL-Manrope.txt`) |
| Foto: architektura s dubem (hero maska, Vize) | `src/assets/images/architecture-oak-house.jpg` | `Inspiration/photo-inspirace-1.jpeg` dodaná klientem jako inspirace | **Licence neznámá — ilustrační.** Před zveřejněním ověřit práva nebo nahradit. |
| Foto: portrét v interiéru (Pro majitele) | `src/assets/images/portrait-owner-interior.jpg` | `Inspiration/photo-inspirace-4.jpeg` dodaná klientem jako inspirace | **Licence neznámá — ilustrační.** Na webu popsáno „Ilustrační fotografie“. Osoba není prezentována jako člen FSG. Nahradit. |

Fotografie se při buildu převádějí do AVIF a WebP v šířkách 600–2000 px. Mobilní a desktopové ořezy řeší `object-position` a různé poměry stran (hero: centrální list; Vize: 4:5 mobil / 4:3 tablet / 5:6 desktop na kmen dubu a střechu; portrét: 4:5 mobil / plná výška desktop).

Nepoužito: `photo-inspirace-2.jpeg` (screenshot cizího webu), `photo-inspirace-3.jpeg` (cizí grafika — jen jako inspirace pro výřez symbolu).

## Chybějící — specifikace

| Asset | Specifikace |
|---|---|
| Originální logo FSG (všechny varianty) | SVG křivky: primary horizontal, secondary vertical, symbol; positive + negative |
| Kompaktní logo FSG | manuál: „není dodané“ |
| Loga 3 společností skupiny | SVG, pozitiv i negativ, + informace o barevnosti značky |
| Logo HardWood Investments | SVG, pozitiv; souhlas s použitím |
| Hero fotografie | architektura v přírodě / vzrostlý strom, teplé denní světlo, min. 2400 × 2000 px, motiv čitelný v listové masce (dominantní svislá struktura uprostřed) |
| Vize | vertikální ořez 5:6, min. 1600 × 1920 px — strom, materiál, světlo; může být vlastní fotografie provozovny bez lidí |
| Pro majitele | autentický portrét zkušeného člověka v přirozeném prostředí, denní světlo, zemité tóny, vertikální 4:5 a 3:4, min. 1500 × 2000 px, souhlas zobrazené osoby |
| Fotografie / vizuály společností | volitelně jedna fotografie za značku (provozovna, detail), 4:5 |
| Minimální velikost loga | manuál: „doplnit po schválení“ — pracovně 120 px (horizontální) / 20 px (symbol) |
