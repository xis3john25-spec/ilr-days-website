import { PAGES } from '../lib/pages';
import { UPDATED } from '../lib/site';

export function GET({ site }) {
  const urls = PAGES.map(
    (p) => `  <url><loc>${new URL(p.path, site).href}</loc><lastmod>${p.lastmod || UPDATED.iso}</lastmod></url>`,
  ).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
