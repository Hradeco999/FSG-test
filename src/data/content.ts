/**
 * Homepage copy, separated from presentation.
 *
 * Status legend (mirrors CONTENT-REVIEW.md):
 *   confirmed — taken from the brand guidelines
 *   working   — studio working copy, needs client approval
 *   [K]       — section marked [K] in the IA; needs client input
 *
 * Localisation: add `sk` / `en` objects with the same shape and pick by locale.
 */
import type { Locale } from './site';

const cs = {
  meta: {
    title: 'Funeral Service Group — Úcta k tradici. Jistota pro budoucnost.',
    description:
      'Funeral Service Group je skupina pohřebních společností s dlouhodobou perspektivou. Navazujeme na tradici, zkušenosti a hodnotu, kterou jednotlivé společnosti vybudovaly.',
  },

  nav: {
    label: 'Hlavní navigace',
    items: [
      { label: 'O skupině', href: '#o-skupine' },
      { label: 'Naše společnosti', href: '#spolecnosti' },
      { label: 'Pro majitele', href: '#pro-majitele' },
    ],
    cta: { label: 'Kontakt', href: '#kontakt' },
    menuOpen: 'Menu',
    menuClose: 'Zavřít',
    skip: 'Přejít na obsah',
  },

  hero: {
    // confirmed — claim from brand guidelines (exact wording)
    title: ['Úcta k tradici.', 'Jistota pro', 'budoucnost.'],
    titleText: 'Úcta k tradici. Jistota pro budoucnost.',
    // working
    lead: 'Propojujeme zkušenosti a tradici pohřebních společností s dlouhodobou vizí jejich dalšího rozvoje.',
    primary: { label: 'Poznat skupinu', href: '#o-skupine' },
    secondary: { label: 'Pro majitele společností', href: '#pro-majitele' },
    imageAlt: '',
  },

  about: {
    // working
    title: ['Skupina,', 'nikoliv fond'],
    lead: 'Funeral Service Group sdružuje pohřební společnosti, které chtějí ve své práci pokračovat i v dalších desetiletích.',
    body: [
      'Do oboru nevstupujeme na několik let a nehledáme rychlý výnos. Zajímá nás, jak dobrá pohřební služba funguje dnes a co je potřeba, aby fungovala stejně dobře i za dvacet let.',
      'Hodnota každé společnosti je v lidech, v jejich zkušenosti a ve vztahu k místu, kde působí. Na tom chceme stavět, ne to nahrazovat.',
    ],
  },

  vision: {
    // working [K]
    title: 'Dlouhodobá vize',
    body: [
      'Důvěra se v pohřebnictví buduje po generace. Řada rodinných společností dnes stojí před otázkou, kdo a jak bude jejich práci rozvíjet dál.',
      'FSG vzniká jako odpověď na tuto otázku: skupina s jasnými hodnotami a odpovědným vedením, která si váží práce předchozích generací.',
    ],
    imageAlt:
      'Moderní dům z betonu a skla pod korunou starého dubu, interiér prosvětlený večerním sluncem.',
  },

  principles: {
    // working
    title: ['Principy,', 'na kterých stavíme'],
    items: [
      {
        title: 'Respekt k tradici',
        text: 'Historie každé společnosti je její hodnota. Na zavedené postupy a vztahy navazujeme, nepřepisujeme je.',
      },
      {
        title: 'Dlouhodobá perspektiva',
        text: 'Rozhodujeme v horizontu let, ne čtvrtletí. Měřítkem úspěchu je pro nás to, co vydrží.',
      },
      {
        title: 'Odpovědnost',
        text: 'K rodinám, které se na pohřební služby obracejí v nejtěžších chvílích, i k lidem, kteří tuto práci dělají.',
      },
      {
        title: 'Spolupráce',
        text: 'Společnosti ve skupině se mohou učit jedna od druhé. Zkušenost jedné usnadní cestu ostatním.',
      },
    ],
  },

  companies: {
    // working
    title: 'Naše společnosti',
    lead: 'Každá ze značek skupiny má vlastní historii, tým a místo, kde ji lidé znají.',
    placeholderNote: 'Logo a údaje doplníme',
    visitLabel: 'Web společnosti',
  },

  benefits: {
    // working [K] — not guarantees, not an offer
    title: ['Silnější', 'díky spojení'],
    question: 'Co může spojení se skupinou znamenat pro vaši společnost?',
    items: [
      {
        title: 'Klid pro další roky',
        text: 'Větší celek snáze unese výkyvy trhu, legislativy i provozu, které by jedna firma nesla sama.',
      },
      {
        title: 'Zkušenosti z praxe',
        text: 'Přístup k tomu, co se osvědčilo jinde: v provozu, ve službách pro rodiny i ve vedení lidí.',
      },
      {
        title: 'Prostor pro rozvoj',
        text: 'Lidi, vybavení a služby je možné rozvíjet s oporou širšího celku, ne jen z vlastních sil.',
      },
      {
        title: 'Pokračování firmy',
        text: 'Promyšlená cesta pro chvíli, kdy se otevírá otázka nástupnictví a předání vedení.',
      },
      {
        title: 'Sdílené zázemí',
        text: 'Administrativa, nákup nebo technologie mohou být společné, aby se týmy mohly věnovat rodinám.',
      },
      {
        title: 'Jméno, které zůstává',
        text: 'Značka, kterou lidé v regionu znají a které věří, má hodnotu. Dává smysl ji zachovat.',
      },
    ],
    note: 'Konkrétní podoba spolupráce vždy vychází z osobního rozhovoru.',
  },

  background: {
    // working [K] — relationship to HardWood Investments must be confirmed
    title: 'Stabilní zázemí',
    text: 'Skupina se opírá o zázemí společnosti HardWood Investments. Díky tomu může plánovat v dlouhém horizontu a jednat jako stabilní partner.',
    partnerName: 'HardWood Investments',
    partnerLogo: null as string | null,
    partnerNote: 'Originální logo doplníme',
  },

  owners: {
    // working — main conversion section
    title: ['Budoucnost toho,', 'co jste vybudovali'],
    lead: 'Pokud přemýšlíte, jak bude vaše společnost fungovat za deset let, kdo ji povede a co z ní zůstane, rádi si o tom s vámi promluvíme.',
    questions: [
      'Kdo převezme vedení, až se rozhodnete ustoupit?',
      'Jak zachovat jméno, které jste budovali celý život?',
      'Jak firmu dál rozvíjet, aniž by ztratila svůj charakter?',
    ],
    questionsLabel: 'Otázky, se kterými za námi majitelé přicházejí',
    reassurance: 'Nemusíte mít hotové rozhodnutí. První rozhovor je nezávazný a vede se v klidu a soukromí.',
    cta: { label: 'Promluvme si', href: '#kontakt' },
    imageAlt: 'Muž středního věku v modrém svetru stojí v klidném, světlém interiéru.',
    imageCaption: 'Ilustrační fotografie',
  },

  contact: {
    // working
    title: ['Začněme', 'rozhovorem'],
    lead: 'Napište nám pár řádků. Ozveme se a domluvíme osobní setkání nebo telefonát v termínu, který vám vyhovuje.',
    form: {
      name: 'Jméno a příjmení',
      email: 'E-mail',
      phone: 'Telefon',
      optional: 'nepovinné',
      message: 'Zpráva',
      messageHint: 'Stačí pár vět o vaší společnosti a o tom, co vás zajímá.',
      submit: 'Kontaktujte nás',
      sending: 'Odesílám…',
      privacy:
        'Vaše údaje použijeme pouze k tomu, abychom vám odpověděli.',
      success: 'Děkujeme. Zprávu jsme přijali a ozveme se vám.',
      failure: 'Zprávu se nepodařilo odeslat. Zkuste to prosím znovu za chvíli.',
      errors: {
        summary: 'Formulář obsahuje chyby. Opravte prosím označená pole.',
        nameRequired: 'Vyplňte prosím jméno a příjmení.',
        emailRequired: 'Vyplňte prosím e-mail.',
        emailInvalid: 'Zadejte e-mail ve tvaru jmeno@domena.cz.',
        phoneInvalid: 'Telefon může obsahovat jen číslice, mezery a znak +.',
        messageRequired: 'Napište nám prosím krátkou zprávu.',
      },
    },
  },

  footer: {
    navLabel: 'Navigace v patičce',
    claim: 'Úcta k tradici. Jistota pro budoucnost.',
    legalPending: 'Právní údaje společnosti (název, IČO, sídlo) a kontakty doplníme po schválení.',
    rights: 'Funeral Service Group',
    backToTop: 'Zpět nahoru',
  },
};

export type Content = typeof cs;

const dictionaries: Partial<Record<Locale, Content>> = { cs };

/**
 * Czech typesetting: bind one-letter prepositions and conjunctions (k, s, v, z, o, u, a, i)
 * to the following word with a no-break space, so they never end a line.
 */
const ONE_LETTER = /(^|[\s(„])([AaIiKkOoSsUuVvZz])\s+/g;
export function typeset(text: string): string {
  // Run twice: overlapping matches such as "a v" need a second pass.
  return text.replace(ONE_LETTER, '$1$2\u00A0').replace(ONE_LETTER, '$1$2\u00A0');
}
function typesetDeep<T>(value: T): T {
  if (typeof value === 'string') return typeset(value) as T;
  if (Array.isArray(value)) return value.map(typesetDeep) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, k === 'href' ? v : typesetDeep(v)]),
    ) as T;
  }
  return value;
}
const typeset_cache = new Map<Locale, Content>();

export function getContent(locale: Locale = 'cs'): Content {
  if (!typeset_cache.has(locale)) typeset_cache.set(locale, typesetDeep(dictionaries[locale] ?? cs));
  return typeset_cache.get(locale)!;
}
