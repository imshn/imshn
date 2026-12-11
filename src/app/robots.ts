import type { MetadataRoute } from 'next';

const site = 'https://imshn.vercel.app';
const aiCrawlers = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }, ...aiCrawlers.map((userAgent) => ({ userAgent, allow: '/' }))],
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
