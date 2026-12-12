import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

// Search engines and AI assistants are welcome: being read and quoted is how new clients find the site.
const crawlers = [
  'Googlebot',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'DuckAssistBot',
  'meta-externalagent',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }, ...crawlers.map((userAgent) => ({ userAgent, allow: '/' }))],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
