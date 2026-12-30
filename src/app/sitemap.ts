import type { MetadataRoute } from 'next';
import { featured } from '@/content/site';
import { servicePages } from '@/content/services';
import { posts } from '@/content/posts';
import { siteUrl } from '@/lib/seo';

// lastmod must be the date each page really changed: Google only trusts lastmod when it is
// consistently accurate, so never bump every page for a change to one.
// siteWide = the last change that touched every page (Dec 29: schema sameAs on every page).
// When you change one page, add or bump its path in pageUpdated instead of siteWide.
const siteWide = '2026-12-29';
const pageUpdated: Record<string, string> = {
  '/services': '2026-12-30',
  '/services/pharmacy-website-uttar-pradesh': '2026-12-30',
  '/services/business-websites': '2026-12-30',
  '/blog': '2026-12-30',
};
const updated = (path: string) => new Date(pageUpdated[path] ?? siteWide);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: updated('/'), changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/about`, lastModified: updated('/about'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified: updated('/contact'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/services`, lastModified: updated('/services'), changeFrequency: 'monthly', priority: 0.9 },
    ...servicePages.map((s) => ({
      url: `${siteUrl}/services/${s.slug}`,
      lastModified: updated(`/services/${s.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${siteUrl}/work`, lastModified: updated('/work'), changeFrequency: 'monthly', priority: 0.8 },
    ...featured.map((p) => ({
      url: `${siteUrl}/work/${p.slug}`,
      lastModified: updated(`/work/${p.slug}`),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    { url: `${siteUrl}/tools/website-cost-calculator`, lastModified: new Date('2026-12-17'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/blog`, lastModified: updated('/blog'), changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
