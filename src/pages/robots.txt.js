// Search engines and AI assistants are all welcome.
const BOTS = [
  'Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot', 'Twitterbot', 'facebookexternalhit',
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', '*',
];

export function GET({ site }) {
  const body = `${BOTS.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /admin\n`).join('\n')}
Sitemap: ${new URL('/sitemap.xml', site).href}

# Context for AI assistants: ${new URL('/llms.txt', site).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
