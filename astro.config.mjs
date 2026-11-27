import { defineConfig } from 'astro/config';

// The live address. When you buy a domain, set PUBLIC_SITE_URL in Vercel (or
// change it here) and every canonical link, sitemap and llms.txt follows it.
const site = process.env.PUBLIC_SITE_URL || 'https://ilr-days.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
});
