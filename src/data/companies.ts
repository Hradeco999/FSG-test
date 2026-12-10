/**
 * Companies within FSG.
 *
 * NONE of the companies below are confirmed. Names, logos, descriptions,
 * regions and URLs are transparent placeholders until the client supplies them.
 * To add a company, append an object; the gallery adapts to any count.
 */
export type CompanyTone = 'forest' | 'stone' | 'sage';

export interface Company {
  id: string;
  /** Display name. */
  name: string;
  /** Path to the company's own original logo in /public/logos/companies (SVG preferred). */
  logo: string | null;
  /** Short characterisation — one or two sentences. */
  description: string;
  /** Confirmed area of operation, e.g. a region. */
  region: string | null;
  /** Company's own website. Rendered as a link only when present. */
  url: string | null;
  /** Plate colour; must respect the company's own identity once known. */
  tone: CompanyTone;
  /** Marks unconfirmed data so the UI can label it honestly. */
  placeholder: boolean;
}

export const companies: Company[] = [
  {
    id: 'spolecnost-1',
    name: 'Společnost 1',
    logo: null,
    description: 'Krátkou charakteristiku společnosti, její historii a zaměření doplní klient.',
    region: null,
    url: null,
    tone: 'forest',
    placeholder: true,
  },
  {
    id: 'spolecnost-2',
    name: 'Společnost 2',
    logo: null,
    description: 'Krátkou charakteristiku společnosti, její historii a zaměření doplní klient.',
    region: null,
    url: null,
    tone: 'stone',
    placeholder: true,
  },
  {
    id: 'spolecnost-3',
    name: 'Společnost 3',
    logo: null,
    description: 'Krátkou charakteristiku společnosti, její historii a zaměření doplní klient.',
    region: null,
    url: null,
    tone: 'sage',
    placeholder: true,
  },
];
