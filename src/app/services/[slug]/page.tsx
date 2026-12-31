import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import FaqList from '@/components/site/FaqList';
import JsonLd from '@/components/site/JsonLd';
import CalendlyButton from '@/components/site/CalendlyButton';
import Guarantee from '@/components/site/Guarantee';
import TrackedLink from '@/components/site/TrackedLink';
import { Contact } from '@/components/site/About';
import { getService, servicePages } from '@/content/services';
import { posts } from '@/content/posts';
import { clientSites, featured, profile } from '@/content/site';
import { breadcrumbNode, businessNode, faqNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const calculatorServices = ['business-websites', 'shopify-development', 'mvp-development', 'mobile-app-development', 'freelance-app-developer'];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: s.name, path },
  ];
  const projects = featured.filter((p) => s.proof.includes(p.slug));
  const sites = clientSites.filter((c) => s.proof.includes(c.name));
  const related = s.related.map(getService).filter(Boolean);
  const guides = posts.filter((p) => p.service === s.slug);

  const data = graph(
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}${path}#page`,
      url: `${siteUrl}${path}`,
      name: s.metaTitle,
      description: s.metaDescription,
      isPartOf: { '@id': ids.website },
      mainEntity: { '@id': `${siteUrl}${path}#service` },
      ...(s.sources && {
        citation: s.sources.map((c) => ({ '@type': 'CreativeWork', name: c.name, url: c.url })),
      }),
    },
    {
      '@type': 'Service',
      '@id': `${siteUrl}${path}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.answer,
      url: `${siteUrl}${path}`,
      provider: { '@id': ids.business },
      areaServed: s.areaServed ?? businessNode.areaServed,
      ...(s.pricing && {
        offers: s.pricing.offers.map((o) => ({
          '@type': 'Offer',
          priceCurrency: o.currency,
          priceSpecification: o.unit
            ? { '@type': 'UnitPriceSpecification', minPrice: o.price, ...(o.maxPrice && { maxPrice: o.maxPrice }), priceCurrency: o.currency, unitText: o.unit }
            : { '@type': 'PriceSpecification', minPrice: o.price, priceCurrency: o.currency },
        })),
      }),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${s.name}: what is included`,
        itemListElement: s.included.map((i) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: i.title, description: i.body },
        })),
      },
    },
    faqNode(s.faqs, path),
    businessNode,
    personNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <section data-hero className="wrap pb-16 pt-14 md:pb-24 md:pt-20">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-6xl">
            {s.h1}
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-ink">{s.answer}</p>
          {s.pricing && (
            <p className="mt-5 inline-flex rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-ink">
              {s.pricing.line}
            </p>
          )}
          <div className="mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
            {s.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-dark" data-magnetic>
              Get a fixed quote
            </a>
            <CalendlyButton className="btn btn-light">Book a 30-min call</CalendlyButton>
            <TrackedLink
              method="whatsapp"
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Message on WhatsApp
            </TrackedLink>
          </div>
          <Guarantee className="mt-5" />
        </section>

        {s.brief && (
          <section id="checklist" className="border-t border-line bg-white">
            <div className="wrap py-20 md:py-28">
              <p data-reveal className="eyebrow">{s.brief.eyebrow}</p>
              <h2 data-reveal className="section-title mt-4 max-w-3xl">{s.brief.title}</h2>
              <p data-reveal className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{s.brief.lead}</p>
              <ol data-reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {s.brief.items.map((i, n) => (
                  <li key={i.title} className="bg-paper p-7">
                    <span className="font-mono text-xs text-muted">{String(n + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{i.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{i.body}</p>
                  </li>
                ))}
              </ol>
              <p data-reveal className="mt-8 max-w-3xl text-[15px] leading-relaxed text-muted">{s.brief.note}</p>
            </div>
          </section>
        )}

        {s.package && (
          <section id="package" className="border-t border-line">
            <div className="wrap py-20 md:py-28">
              <p data-reveal className="eyebrow">{s.package.eyebrow ?? 'The package'}</p>
              <h2 data-reveal className="section-title mt-4 max-w-3xl">{s.package.title}</h2>
              <p data-reveal className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{s.package.lead}</p>
              <ul data-reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {s.package.items.map((i) => (
                  <li key={i.title} className="bg-white p-7">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{i.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{i.body}</p>
                  </li>
                ))}
              </ul>
              <p data-reveal className="mt-8 inline-flex rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-ink">
                {s.package.timeline}
              </p>
              <p data-reveal className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">{s.package.notIncluded}</p>
            </div>
          </section>
        )}

        <section className="border-t border-line bg-white">
          <div className="wrap py-20 md:py-28">
            <p data-reveal className="eyebrow">What is included</p>
            <h2 data-reveal className="section-title mt-4 max-w-3xl">What you get.</h2>
            <div data-reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {s.included.map((i) => (
                <div key={i.title} className="bg-paper p-8">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{i.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{i.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="wrap py-20 md:py-28">
            <p data-reveal className="eyebrow">Proof</p>
            <h2 data-reveal className="section-title mt-4 max-w-3xl">{s.proofNote}</h2>
            <ul data-stagger className="mt-12 grid gap-8 md:grid-cols-2">
              {projects.map((p) => (
                <li key={p.slug} className="rounded-2xl border border-line bg-white p-6">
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
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                    <Link href={`/work/${p.slug}`} className="hover:underline hover:underline-offset-4">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                  <Link href={`/work/${p.slug}`} className="link-arrow mt-5 text-sm font-medium">
                    Read the case study
                  </Link>
                </li>
              ))}
              {sites.map((c) => (
                <li key={c.name} className="rounded-2xl border border-line bg-white p-6">
                  <Image
                    src={c.image}
                    alt={`${c.name} website home page`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="mb-6 h-auto w-full rounded-xl border border-line"
                  />
                  <p className="eyebrow">{c.kind}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{c.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.summary}</p>
                  <a href={c.live} target="_blank" rel="noopener noreferrer" className="link-arrow mt-5 text-sm font-medium">
                    Visit the website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="wrap py-14 md:py-16">
            <div className="max-w-3xl rounded-2xl border border-line bg-white p-8 md:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Want a fixed price for your project?</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink">
                Send a few lines about what you need. I reply within 24 hours with questions or a written scope and a
                fixed quote, before any work starts.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <TrackedLink
                  method="whatsapp"
                  href={`${profile.whatsapp.split('?')[0]}?text=${encodeURIComponent(`I saw your ${s.name} page and I'd like a fixed quote for my project`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark"
                >
                  Message me on WhatsApp
                </TrackedLink>
                <a href="#contact" className="btn btn-light">
                  Send a project brief
                </a>
              </div>
              <Guarantee className="mt-5" />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white">
          <div className="wrap py-20 md:py-28">
            <p data-reveal className="eyebrow">How I work</p>
            <h2 data-reveal className="section-title mt-4 max-w-3xl">Clear scope, fixed prices and progress you can see.</h2>
            <ol data-stagger className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
              {[
                ['Scope and fixed quote', 'A short call, then a written scope, milestones and a fixed price before any work starts.'],
                ['Preview from day one', 'A live preview link from the first day, with written updates every one to two days.'],
                ['Milestones you can test', 'Each milestone ends with something working that you click through and sign off.'],
                ['Clean handover', 'Documented code in your own accounts, plus a short walkthrough video.'],
              ].map(([t, b], i) => (
                <li key={t} className="border-t border-ink pt-6">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <FaqList faqs={s.faqs} />

        {s.sources && (
          <section id="sources" className="border-t border-line">
            <div className="wrap py-14 md:py-16">
              <p className="eyebrow">Sources</p>
              <ul className="mt-6 max-w-3xl space-y-3 text-[15px] leading-relaxed">
                {s.sources.map((c) => (
                  <li key={c.url}>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4 hover:text-muted">
                      {c.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
                Checked on 30 December 2026. I am a web developer, not a lawyer, and this page is not legal advice.
              </p>
            </div>
          </section>
        )}

        <section className="border-t border-line">
          <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-24">
            <div>
              <p className="eyebrow">Related services</p>
              <ul className="mt-6 space-y-3">
                {related.map((r) => (
                  <li key={r!.slug}>
                    <Link href={`/services/${r!.slug}`} className="link-arrow text-lg font-medium">
                      {r!.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {guides.length > 0 && (
              <div>
                <p className="eyebrow">Guides</p>
                <ul className="mt-6 space-y-3">
                  {calculatorServices.includes(s.slug) && (
                    <li>
                      <Link href="/tools/website-cost-calculator" className="link-arrow text-lg font-medium">
                        Cost calculator: what this costs in India
                      </Link>
                    </li>
                  )}
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/blog/${g.slug}`} className="link-arrow text-lg font-medium">
                        {g.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
        <Contact />
        <div className="h-20 md:hidden" aria-hidden="true" />
      </main>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-line bg-paper/95 p-3 backdrop-blur md:hidden">
        <TrackedLink
          method="whatsapp"
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark flex-1 justify-center"
        >
          WhatsApp me
        </TrackedLink>
        <a href="#contact" className="btn btn-light flex-1 justify-center">
          Get a fixed quote
        </a>
      </div>
      <JsonLd data={data} />
    </>
  );
}
