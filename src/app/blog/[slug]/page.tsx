import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import FaqList from '@/components/site/FaqList';
import JsonLd from '@/components/site/JsonLd';
import TrackedLink from '@/components/site/TrackedLink';
import Guarantee from '@/components/site/Guarantee';
import { Contact } from '@/components/site/About';
import { getPost, posts } from '@/content/posts';
import { getService } from '@/content/services';
import { profile } from '@/content/site';
import { breadcrumbNode, faqNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const calculatorPosts = ['website-redesign-cost', 'website-cost-in-india', 'app-development-cost-in-india', 'shopify-pricing-india', 'how-much-does-an-mvp-cost', 'wordpress-vs-shopify-india', 'shopify-store-setup-india', 'ecommerce-website-cost-in-india'];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.metaTitle,
    description: p.description,
    path: `/blog/${p.slug}`,
    type: 'article',
    publishedTime: p.published,
    modifiedTime: p.updated,
    image: `/blog/${p.slug}/opengraph-image`,
  });
}

const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function anchor(h: string) {
  return h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const service = getService(p.service);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: p.title.split(':')[0], path },
  ];
  const more = posts.filter((o) => o.slug !== p.slug);
  /** A mid-article ask after about half the sections; mid-page CTAs convert ~3x bottom-of-page ones (First Page Sage, 2025). */
  const midBlock = p.blocks.length >= 3 ? Math.floor(p.blocks.length / 2) - 1 : -1;

  const data = graph(
    {
      '@type': 'BlogPosting',
      '@id': `${siteUrl}${path}#post`,
      mainEntityOfPage: `${siteUrl}${path}`,
      url: `${siteUrl}${path}`,
      headline: p.title,
      description: p.description,
      abstract: p.answer,
      datePublished: p.published,
      dateModified: p.updated,
      inLanguage: 'en',
      author: { '@id': ids.person },
      publisher: { '@id': ids.person },
      image: `${siteUrl}/blog/${p.slug}/opengraph-image`,
      ...(p.sources ? { citation: p.sources.map((src) => ({ '@type': 'CreativeWork', name: src.name, url: src.url })) } : {}),
      isPartOf: { '@id': `${siteUrl}/blog#blog` },
      ...(service ? { about: { '@id': `${siteUrl}/services/${service.slug}#service` } } : {}),
    },
    faqNode(p.faqs, path),
    personNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <article>
          <header data-hero className="wrap pb-10 pt-14 md:pt-20">
            <Breadcrumbs items={crumbs} />
            <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[3.25rem]">
              {p.title}
            </h1>
            <p className="mt-6 text-sm text-muted">
              By{' '}
              <Link href="/about" rel="author" className="font-medium text-ink underline underline-offset-4">
                {profile.name}
              </Link>
              , full-stack developer · <time dateTime={p.updated}>{formatDate(p.updated)}</time>
            </p>
          </header>
          <div className="wrap pb-16 md:pb-24">
            <div className="max-w-3xl">
              <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
                <p className="eyebrow">Short answer</p>
                <p className="mt-3 text-lg leading-relaxed text-ink md:text-xl">{p.answer}</p>
              </div>
              {calculatorPosts.includes(p.slug) && (
                <p className="mt-6 text-[15px] leading-relaxed text-ink/80">
                  Want a number for your own project?{' '}
                  <Link href="/tools/website-cost-calculator" className="font-medium text-ink underline underline-offset-4">
                    Try the free cost calculator
                  </Link>
                  .
                </p>
              )}
              <nav aria-label="On this page" className="mt-10 rounded-2xl border border-line p-6">
                <p className="eyebrow">On this page</p>
                <ol className="mt-3 space-y-2">
                  {p.blocks.map((b) => (
                    <li key={b.h2}>
                      <a href={`#${anchor(b.h2)}`} className="text-ink/85 underline-offset-4 hover:underline">
                        {b.h2}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              {p.blocks.map((b, i) => (
                <Fragment key={b.h2}>
                <section id={anchor(b.h2)} className="mt-14 scroll-mt-24">
                  <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{b.h2}</h2>
                  {b.paras?.map((t) => (
                    <p key={t} className="mt-5 text-lg leading-relaxed text-ink/85">
                      {t}
                    </p>
                  ))}
                  {b.list && (
                    <ul className="mt-5 space-y-3">
                      {b.list.map((t) => (
                        <li key={t} className="flex gap-3 text-lg leading-relaxed text-ink/85">
                          <span className="mt-[13px] h-1 w-3 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {b.table && (
                    <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
                      <table className="w-full min-w-[28rem] border-collapse text-left text-[15px] md:text-base">
                        <caption className="px-5 pt-4 text-left text-sm text-muted">{b.table.caption}</caption>
                        <thead>
                          <tr className="border-b border-line">
                            {b.table.head.map((h) => (
                              <th key={h} scope="col" className="px-5 py-3 font-semibold text-ink">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {b.table.rows.map((r) => (
                            <tr key={r.join('|')} className="border-b border-line last:border-0">
                              {r.map((c, i) =>
                                i === 0 ? (
                                  <th key={i} scope="row" className="px-5 py-3 font-medium text-ink">
                                    {c}
                                  </th>
                                ) : (
                                  <td key={i} className="px-5 py-3 text-ink/85">
                                    {c}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {b.after?.map((t) => (
                    <p key={t} className="mt-5 text-lg leading-relaxed text-ink/85">
                      {t}
                    </p>
                  ))}
                  {b.links && b.links.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {b.links.map((l) => (
                        <li key={l.href} className="text-lg leading-relaxed">
                          <Link href={l.href} className="font-medium text-ink underline underline-offset-4">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                {i === midBlock && (
                  <aside aria-label="Get a quote" className="mt-14 rounded-2xl border border-line bg-white p-6 md:p-8">
                    <p className="text-xl font-semibold tracking-tight text-ink md:text-2xl">Want a fixed price for your project?</p>
                    <p className="mt-3 text-lg leading-relaxed text-ink/85">
                      Tell me in a few lines what you need and I will reply with a fixed price, free. No call needed to start.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <TrackedLink
                        method="whatsapp"
                        href={`${profile.whatsapp.split('?')[0]}?text=${encodeURIComponent(`Hi Shahnawaz, I read your guide "${p.title.split(':')[0]}" and I'd like a price for my project.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark"
                      >
                        Message me on WhatsApp
                      </TrackedLink>
                      <Link href="#contact" className="btn btn-light">
                        Send a project brief
                      </Link>
                    </div>
                    <Guarantee className="mt-5" />
                  </aside>
                )}
                </Fragment>
              ))}
              {p.sources && p.sources.length > 0 && (
                <section className="mt-14" aria-labelledby="sources">
                  <h2 id="sources" className="text-xl font-semibold tracking-tight text-ink">
                    Sources
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {p.sources.map((src) => (
                      <li key={src.url} className="text-[15px] leading-relaxed text-ink/80">
                        <a href={src.url} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-ink">
                          {src.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {service && (
                <aside className="mt-16 rounded-2xl bg-ink p-8 text-paper">
                  <p className="eyebrow !text-paper/60">Work with me</p>
                  <p className="mt-3 text-2xl font-semibold tracking-tight">{service.h1.split(':')[0]}</p>
                  <p className="mt-3 leading-relaxed text-paper/70">{service.answer}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/services/${service.slug}`} className="btn bg-paper text-ink hover:bg-white">
                      See {service.name}
                    </Link>
                    <a href="#contact" className="btn btn-outline-light">
                      Get a fixed quote
                    </a>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </article>
        <FaqList faqs={p.faqs} title="Related questions." />
        <section className="border-t border-line">
          <div className="wrap py-16 md:py-20">
            <p className="eyebrow">More guides</p>
            <ul data-stagger className="mt-6 grid gap-6 md:grid-cols-3">
              {more.map((o) => (
                <li key={o.slug}>
                  <Link href={`/blog/${o.slug}`} className="text-lg font-semibold tracking-tight text-ink hover:underline hover:underline-offset-4">
                    {o.title}
                  </Link>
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
