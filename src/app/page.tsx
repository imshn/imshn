import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Work from '@/components/site/Work';
import { Process, Services } from '@/components/site/Services';
import { About, Contact } from '@/components/site/About';
import Faq from '@/components/site/Faq';
import { clientSites, faqs, featured, profile, services } from '@/content/site';

const site = 'https://imshn.vercel.app';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: site,
      name: profile.name,
      inLanguage: 'en',
      publisher: { '@id': `${site}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${site}/#person`,
      name: profile.name,
      alternateName: 'Shaan',
      jobTitle: 'Freelance full-stack developer',
      url: site,
      image: `${site}/work/shahnawaz.webp`,
      email: `mailto:${profile.email}`,
      worksFor: { '@type': 'Organization', name: 'Umber' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Technology Madras' },
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Shopify', 'SaaS development', 'AI integration', 'OpenAI API', 'React Native'],
      sameAs: [profile.github, profile.linkedin, profile.upwork],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${site}/#service`,
      name: `${profile.name}, full-stack development`,
      url: site,
      image: `${site}/opengraph-image`,
      email: profile.email,
      founder: { '@id': `${site}/#person` },
      areaServed: 'Worldwide',
      serviceType: services.map((s) => s.title),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Development services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.body },
        })),
      },
    },
    {
      '@type': 'ItemList',
      '@id': `${site}/#work`,
      name: 'Selected work',
      itemListElement: [...featured, ...clientSites].map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.name,
          description: p.summary,
          creator: { '@id': `${site}/#person` },
          ...(p.live ? { url: p.live } : {}),
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${site}/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
