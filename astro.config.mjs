import { defineConfig } from 'astro/config';

// No domain yet. When you have one, set PUBLIC_SITE_URL (for example in .env
// or in Vercel) and every canonical link, sitemap and llms.txt follows it.
const site = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
});
