import Link from 'next/link';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import JsonLd from '@/components/site/JsonLd';
import { Contact } from '@/components/site/About';
import Pricing from '@/components/site/Pricing';
import { servicePages } from '@/content/services';
import { breadcrumbNode, businessNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const path = '/services';
const title = 'Services: MVP, SaaS, Shopify, AI Automation and App Development';
const description =
  'MVPs and SaaS, Next.js web apps, Shopify stores, AI features, n8n automation, business websites and React Native apps from one freelance developer.';

export const metadata = pageMetadata({ title, description, path });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path },
];

export default function ServicesPage() {
  const data = graph(
    {
      '@type': 'CollectionPage',
      '@id': `${siteUrl}${path}#page`,
      url: `${siteUrl}${path}`,
      name: title,
      description,
      isPartOf: { '@id': ids.website },
      about: { '@id': ids.business },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: servicePages.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            '@id': `${siteUrl}/services/${s.slug}#service`,
            name: s.name,
            description: s.answer,
            url: `${siteUrl}/services/${s.slug}`,
            provider: { '@id': ids.business },
          },
        })),
      },
    },
    businessNode,
    personNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <section data-hero className="wrap pb-16 pt-14 md:pb-20 md:pt-20">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-6xl">
            Development services, from first MVP to the features after launch.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            I&apos;m Mohammed Shahnawaz, a freelance full-stack developer. I build MVPs and SaaS products, Next.js and
            React web apps, Shopify stores, AI features, business websites and React Native apps, for clients in India,
            the US, the UK, the Gulf and elsewhere. Every project gets a written scope and a fixed price before work
            starts.
          </p>
        </section>
        <section className="border-t border-line bg-white">
          <div className="wrap grid gap-px py-16 md:py-24">
            <ul data-reveal className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
              {servicePages.map((s) => (
                <li key={s.slug} className="bg-paper p-8">
                  <h2 className="text-xl font-semibold tracking-tight text-ink">
                    <Link href={`/services/${s.slug}`} className="hover:underline hover:underline-offset-4">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.answer}</p>
                  <Link href={`/services/${s.slug}`} className="link-arrow mt-6 text-sm font-medium">
                    {s.h1.split(':')[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Pricing />
        <Contact />
      </main>
      <JsonLd data={data} />
    </>
  );
}
