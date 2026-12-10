import type { APIRoute } from 'astro';
// Minimal sitemap; only meaningful once SITE_URL (production domain) is set.
export const GET: APIRoute = ({ site }) => {
  const loc = site ? new URL('/', site).href : '/';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${loc}</loc></url></urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
