import { defineConfig } from 'astro/config';

// The live address. Set PUBLIC_SITE_URL in Vercel to override it, and every
// canonical link, sitemap and llms.txt follows it.
const site = process.env.PUBLIC_SITE_URL || 'https://ilrdays.com';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
});
