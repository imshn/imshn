import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import JsonLd from '@/components/site/JsonLd';
import { Contact } from '@/components/site/About';
import { clientSites, featured } from '@/content/site';
import { breadcrumbNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const path = '/work';
const title = 'Work and Case Studies: SaaS, Web Apps, Shopify Stores and Client Websites';
const description =
  'Case studies by Mohammed Shahnawaz: PitchGenie (AI SaaS), MAKE MINE (Shopify), Sable (encrypted chat), a crypto tracker, Claude IDE and client websites.';

export const metadata = pageMetadata({ title, description, path });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Work', path },
];

export default function WorkIndex() {
  const data = graph(
    {
      '@type': 'CollectionPage',
      '@id': `${siteUrl}${path}#page`,
      url: `${siteUrl}${path}`,
      name: title,
      description,
      isPartOf: { '@id': ids.website },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          ...featured.map((p) => ({ name: p.name, url: `${siteUrl}/work/${p.slug}`, description: p.summary })),
          ...clientSites.map((c) => ({ name: c.name, url: c.live, description: c.summary })),
        ].map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'CreativeWork', name: p.name, url: p.url, description: p.description, creator: { '@id': ids.person } },
        })),
      },
    },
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
            Products and websites I&apos;ve built.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Every project here was built by me, Mohammed Shahnawaz, end to end: SaaS products, full-stack web apps, a
            desktop app, a Shopify store and websites for real businesses.
          </p>
        </section>
        <section className="border-t border-line bg-white">
          <div className="wrap py-16 md:py-24">
            <h2 data-reveal className="section-title">Case studies</h2>
            <ul data-stagger className="mt-12 grid gap-8 md:grid-cols-2">
              {featured.map((p) => (
                <li key={p.slug} className="rounded-2xl border border-line bg-paper p-6">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={p.imageAlt ?? ''}
                      width={p.imageSize?.[0] ?? 1440}
                      height={p.imageSize?.[1] ?? 900}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="mb-6 h-auto w-full rounded-xl border border-line"
                    />
                  )}
                  <p className="eyebrow">{p.kind}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                    <Link href={`/work/${p.slug}`} className="hover:underline hover:underline-offset-4">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                    {p.stack.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/work/${p.slug}`} className="link-arrow mt-6 text-sm font-medium">
                    Read the case study
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="border-t border-line">
          <div className="wrap py-16 md:py-24">
            <h2 className="section-title">Client websites</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Websites built for real businesses. See{' '}
              <Link href="/services/business-websites" className="underline underline-offset-4">
                business website development
              </Link>{' '}
              for how I work on these.
            </p>
            <ul data-stagger className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {clientSites.map((c) => (
                <li key={c.name}>
                  <Image
                    src={c.image}
                    alt={`${c.name} website home page`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-xl border border-line"
                  />
                  <p className="eyebrow mt-5">{c.kind}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">{c.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.summary}</p>
                  <a href={c.live} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm font-medium">
                    Visit the website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Contact />
      </main>
      <JsonLd data={data} />
    </>
  );
}
