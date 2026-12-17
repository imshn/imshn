import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Work from '@/components/site/Work';
import { Process, Services } from '@/components/site/Services';
import { About, Contact } from '@/components/site/About';
import Faq from '@/components/site/Faq';
import LatestGuides from '@/components/site/LatestGuides';
import Pricing from '@/components/site/Pricing';
import JsonLd from '@/components/site/JsonLd';
import { clientSites, faqs, featured, profile } from '@/content/site';
import { servicePages } from '@/content/services';
import { businessNode, faqNode, graph, ids, personNode, siteUrl } from '@/lib/seo';

const site = siteUrl;

const jsonLd = graph(
  {
    '@type': 'WebSite',
    '@id': ids.website,
    url: site,
    name: profile.name,
    alternateName: ['Shaan', 'imshn'],
    description: 'Portfolio and services of Mohammed Shahnawaz, freelance full-stack developer.',
    inLanguage: 'en',
    publisher: { '@id': ids.person },
  },
  {
    '@type': 'ProfilePage',
    '@id': `${site}/#page`,
    url: site,
    name: 'Mohammed Shahnawaz, freelance full-stack developer',
    isPartOf: { '@id': ids.website },
    mainEntity: { '@id': ids.person },
  },
  personNode,
  {
    ...businessNode,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Development services',
      itemListElement: servicePages.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': `${site}/services/${s.slug}#service`,
          name: s.name,
          description: s.answer,
          url: `${site}/services/${s.slug}`,
        },
      })),
    },
  },
  {
    '@type': 'ItemList',
    '@id': `${site}/#work`,
    name: 'Selected work',
    itemListElement: [
      ...featured.map((p) => ({ name: p.name, summary: p.summary, url: `${site}/work/${p.slug}` })),
      ...clientSites.map((p) => ({ name: p.name, summary: p.summary, url: p.live })),
    ].map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'CreativeWork', name: p.name, description: p.summary, url: p.url, creator: { '@id': ids.person } },
    })),
  },
  faqNode(faqs, '/'),
);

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
        <Pricing />
        <Process />
        <About />
        <LatestGuides />
        <Faq />
        <Contact />
      </main>
      <JsonLd data={jsonLd} />
    </>
  );
}
