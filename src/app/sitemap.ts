import type { MetadataRoute } from 'next';
import { featured } from '@/content/site';
import { servicePages } from '@/content/services';
import { posts } from '@/content/posts';
import { siteUrl } from '@/lib/seo';

// Update this date when page content changes, so search engines see a real lastmod.
const contentUpdated = new Date('2026-12-17');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: contentUpdated, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/about`, lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/services`, lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.9 },
    ...servicePages.map((s) => ({
      url: `${siteUrl}/services/${s.slug}`,
      lastModified: contentUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${siteUrl}/work`, lastModified: contentUpdated, changeFrequency: 'monthly', priority: 0.8 },
    ...featured.map((p) => ({
      url: `${siteUrl}/work/${p.slug}`,
      lastModified: contentUpdated,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    { url: `${siteUrl}/tools/website-cost-calculator`, lastModified: new Date('2026-12-17'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/blog`, lastModified: contentUpdated, changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
