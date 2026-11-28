// Runs on Vercel before each page. AI and search crawlers do not run browser
// scripts, so their visits are noticed here and counted by the backend. This is
// how the dashboard shows ChatGPT reading your pages.
import { next, waitUntil } from '@vercel/functions';

const CRAWLERS = /chatgpt-user|oai-searchbot|gptbot|perplexity-user|perplexitybot|claude-user|claude-searchbot|claudebot|anthropic-ai|meta-externalagent|ccbot|google-extended|bingbot|googlebot|applebot/i;
const API_URL = process.env.PUBLIC_API_URL || 'https://ilr-days-backend.vercel.app';

export const config = {
  // Pages and the text files written for crawlers. Not images, scripts or admin.
  matcher: ['/((?!_astro|admin|.*\\.(?:png|jpg|jpeg|webp|svg|ico|css|js|woff2)$).*)'],
};

export default function middleware(request) {
  const userAgent = request.headers.get('user-agent') || '';
  if (CRAWLERS.test(userAgent)) {
    waitUntil(fetch(`${API_URL}/v1/bot`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userAgent,
        page: new URL(request.url).pathname,
        env: process.env.VERCEL_ENV === 'production' ? 'prod' : 'dev',
      }),
      signal: AbortSignal.timeout(5000),
    }).catch(() => {}));
  }
  return next();
}
