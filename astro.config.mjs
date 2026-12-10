// @ts-check
import { defineConfig } from 'astro/config';

// Production domain is not confirmed yet. Set SITE_URL (e.g. https://www.example.cz)
// in Netlify once it is — canonical URL and sitemap are only emitted when it exists.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' }, // ~8 kB of CSS — inlining removes render-blocking requests
  image: { responsiveStyles: false },
  i18n: {
    // Czech is the only locale in this phase. sk / en are prepared in src/data/content.ts.
    locales: ['cs'],
    defaultLocale: 'cs',
  },
});
