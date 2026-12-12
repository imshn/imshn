import type { Metadata } from 'next';
import { profile, services as homeServices } from '@/content/site';

export const siteUrl = 'https://imshn.vercel.app';
export const siteName = 'Mohammed Shahnawaz';

export const ids = {
  website: `${siteUrl}/#website`,
  person: `${siteUrl}/#person`,
  business: `${siteUrl}/#business`,
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
};

/** Metadata for an inner page: one title, one description, one canonical URL. */
export function pageMetadata({ title, description, path, type = 'website', publishedTime, modifiedTime }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      type,
      locale: 'en_US',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Mohammed Shahnawaz, full-stack developer' }],
      ...(type === 'article' ? { publishedTime, modifiedTime, authors: [`${siteUrl}/#about`] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}

/** The person behind the site. Every page points at this one @id. */
export const personNode = {
  '@type': 'Person',
  '@id': ids.person,
  name: profile.name,
  alternateName: 'Shaan',
  jobTitle: 'Freelance full-stack developer',
  description:
    'Freelance full-stack developer with 6+ years of experience, shipping production software since 2020. Builds web apps, SaaS products, MVPs, AI features, Shopify stores, business websites and React Native apps for clients worldwide, working remotely from India (UTC+5:30).',
  url: siteUrl,
  image: `${siteUrl}/work/shahnawaz.webp`,
  email: `mailto:${profile.email}`,
  nationality: { '@type': 'Country', name: 'India' },
  worksFor: { '@type': 'Organization', name: 'Umber' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Technology Madras', sameAs: 'https://www.iitm.ac.in' },
  hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'BS in Data Science and Applications, IIT Madras' },
  knowsAbout: [
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'Firebase',
    'Shopify',
    'Liquid',
    'React Native',
    'SaaS development',
    'MVP development',
    'AI integration',
    'OpenAI API',
    'Claude API',
    'Technical SEO',
  ],
  sameAs: [profile.github, profile.linkedin, profile.upwork],
};

/** The freelance practice, as one business entity. */
export const businessNode = {
  '@type': 'ProfessionalService',
  '@id': ids.business,
  name: `${profile.name}, freelance full-stack developer`,
  alternateName: 'Mohammed Shahnawaz Development',
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  logo: `${siteUrl}/icon`,
  email: profile.email,
  founder: { '@id': ids.person },
  foundingDate: '2020',
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Saudi Arabia' },
    { '@type': 'Country', name: 'Kuwait' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
  knowsAbout: personNode.knowsAbout,
  priceRange: 'Fixed-price quotes',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: profile.email,
    url: `${siteUrl}/#contact`,
    availableLanguage: ['English'],
  },
  sameAs: [profile.github, profile.linkedin, profile.upwork],
  serviceType: homeServices.map((s) => s.title),
};

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqNode(faqs: { q: string; a: string }[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${siteUrl}${path}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
