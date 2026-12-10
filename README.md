# Funeral Service Group — web

Homepage FSG (CZ) postavená na Astro 7, čistém CSS a minimu vanilla JS. Statický výstup pro Netlify.

## Požadavky

- Node.js **≥ 22.23.4** (vyžaduje Astro 7). Vyvíjeno na Node 26, Netlify používá Node 24 (`netlify.toml`, `.nvmrc`).
- npm 11+

## Spuštění lokálně

```bash
npm install
npm run dev        # vývojový server na http://localhost:4321
npm run build      # produkční build do dist/
npm run preview    # náhled produkčního buildu
```

Kontrolní screenshoty (Playwright + lokálně nainstalovaný Google Chrome, stahovat prohlížeč netřeba):

```bash
npm run preview            # v jednom terminálu
node scripts/screenshots.mjs screenshots final   # v druhém
```

## Struktura

```
public/
  fonts/        Source Serif 4 + Manrope (WOFF2, latin + latin-ext, OFL)
  logos/        pracovní vektorová trasa loga FSG (Forest / Ivory)
  brand/        maska symbolu pro signature element
src/
  assets/brand/ zdrojová SVG loga (ze kterých scripts/brand-variants.mjs generuje varianty)
  assets/images/ fotografie — Astro z nich generuje AVIF/WebP v několika šířkách
  components/common/   Header, Footer, Button, Logo, SignatureElement
  components/sections/ Hero, About, Vision, Principles, Companies, Benefits, Background, ForOwners, Contact
  data/         site.ts (fakta), companies.ts (společnosti), content.ts (texty, připraveno na sk/en)
  layouts/      BaseLayout.astro (meta, SEO, OG, JSON-LD)
  scripts/main.ts  progresivní vylepšení: header, menu, reveal, signature scroll, formulář
  styles/       tokens.css, typography.css, global.css
scripts/        trace-logo.mjs, normalize-svg.mjs, brand-variants.mjs, screenshots.mjs
```

Texty upravujte v `src/data/content.ts`, společnosti v `src/data/companies.ts`, právní a kontaktní údaje v `src/data/site.ts` (nevyplněné = `null` a na webu se nezobrazí jako skutečné).

## Nasazení na Netlify

1. Nahrajte repozitář na GitHub/GitLab a v Netlify zvolte **Add new site → Import an existing project**.
2. Build command `npm run build`, publish directory `dist` (už v `netlify.toml`).
3. Deploy preview vznikne automaticky. **Na produkční doménu web zatím nepublikujte.**

### Proměnné prostředí

| Proměnná | Kdy | Význam |
|---|---|---|
| `SITE_URL` | po potvrzení domény | např. `https://www.fsg.cz` — zapne canonical URL, absolutní OG URL a sitemap |
| `PUBLIC_INDEXABLE` | jen produkce | `"true"` povolí indexaci (meta robots + robots.txt). Výchozí stav je `noindex` všude |

Žádná tajemství se v klientském kódu nepoužívají.

### Kontaktní formulář (Netlify Forms)

Formulář `kontakt` má `data-netlify="true"` a honeypot `company-website`. Netlify ho detekuje při buildu ze statického HTML.

- Po prvním nasazení zkontrolujte **Site configuration → Forms**, že se formulář `kontakt` objevil.
- Nastavte e-mailové notifikace (**Forms → Form notifications**) na adresu, kterou určí klient.
- **Odeslání nebylo ověřeno** — lokálně Netlify Forms neběží (odeslání na `localhost` skončí srozumitelnou chybovou hláškou). Otestujte na deploy preview.
- Bez JavaScriptu formulář odešle nativně a Netlify přesměruje na `/dekujeme/`.
- Před spuštěním doplňte informaci o zpracování osobních údajů (viz CONTENT-REVIEW.md).

## Výsledky testů po refinementu (10. 12. 2026, lokální produkční build, Chrome přes Playwright)

- `astro build` bez chyb; 0 chyb konzole a 0 chybných požadavků na 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 px; horizontální overflow 0 px na všech šířkách i při zoomu 200 %.
- Bez JavaScriptu: H1 i fotografie viditelné (žádné skryté reveal stavy).
- Kotvy: sekce začínají přesně pod sticky headerem (překryv 0 px).
- Mobilní menu: focus trap, Esc, zámek scrollu; formulář: 3 inline chyby + souhrn, fokus na první chybné pole (na tmavé ploše ověřen kontrast chyb 6,9 : 1).
- Kontrast textů (vlastní měření): nejnižší hodnota 4,68 : 1 (popisek „Logo a údaje doplníme“), běžný sekundární text 5,4–5,7 : 1.
- Nadpisy: 1× H1, H2/H3 bez přeskoků; landmarky header / nav / main / footer.
- **Neověřeno:** Safari/WebKit a Firefox (prohlížeče nejsou nainstalované, stahování ~ stovek MB nebylo možné kvůli místu na disku); Lighthouse/axe po refinementu znovu neměřeny; odeslání Netlify formuláře (živý test bez souhlasu neprovádím).

## Výsledky testů (10. 12. 2026, první verze)

- `astro build` — bez chyb a varování, 2 stránky.
- Konzole — 0 chyb na 1920 / 1440 / 1280 / 1024 / 768 / 390 / 320 px.
- Horizontální overflow — 0 px na všech šířkách.
- Mobilní menu — otevření, focus na první odkaz, Esc zavře a vrátí focus, odkaz zavře menu a odroluje na kotvu.
- Formulář — prázdné odeslání zobrazí souhrn + 3 chyby u polí a fokusuje první; neplatný e-mail hlášen.
- Nadpisy — 1× H1, logická hierarchie H2/H3. Všechny obrázky mají `alt`.
- Lighthouse mobil: Performance 91, Accessibility 100, Best Practices 100, SEO 66*.
- Lighthouse desktop (měřeno před poslední opravou): Performance 100, Accessibility 97, Best Practices 100, SEO 66*. Jediná a11y chyba byla kontrast popisku na plose Sage — po opravě ověřeno mobilním během (100); desktop znovu neměřen.
- CLS 0, TBT 0 ms (mobil), LCP desktop 0,7 s; mobil (simulované pomalé 4G) 3,5 s — LCP je text leadu při výměně webfontu.

\* SEO 66 je záměrné: web je ve stavu `noindex`. Jediný neúspěšný audit je `is-crawlable`; s `PUBLIC_INDEXABLE=true` a `SITE_URL` bude 100.
