/**
 * Site-wide facts. Only confirmed values belong here.
 * Anything `null` is unknown and must NOT be rendered as if it were real.
 * See CONTENT-REVIEW.md for the open questions.
 */
export const site = {
  name: 'Funeral Service Group',
  shortName: 'FSG',
  defaultLocale: 'cs' as const,
  locales: ['cs'] as const, // 'sk' and 'en' planned
  /** Production domain — not confirmed. Set SITE_URL env in Netlify. */
  url: null as string | null,
  /** Legal entity, IČO, registered office, e-mail, phone — not supplied yet. */
  legal: {
    entityName: null as string | null,
    companyId: null as string | null, // IČO
    registeredOffice: null as string | null,
  },
  contact: {
    email: null as string | null,
    phone: null as string | null,
  },
  /** Netlify Forms form name. Delivery must be verified on a deployed preview. */
  contactFormName: 'kontakt',
};

export type Locale = 'cs' | 'sk' | 'en';
