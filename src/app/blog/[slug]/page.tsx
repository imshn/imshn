import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import FaqList from '@/components/site/FaqList';
import JsonLd from '@/components/site/JsonLd';
import { Contact } from '@/components/site/About';
import { getPost, posts } from '@/content/posts';
import { getService } from '@/content/services';
import { profile } from '@/content/site';
import { breadcrumbNode, faqNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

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
              <Link href="/#about" rel="author" className="font-medium text-ink underline underline-offset-4">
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
              {p.blocks.map((b) => (
                <section key={b.h2} className="mt-14">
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
                  {b.after?.map((t) => (
                    <p key={t} className="mt-5 text-lg leading-relaxed text-ink/85">
                      {t}
                    </p>
                  ))}
                </section>
              ))}
              {service && (
                <aside className="mt-16 rounded-2xl bg-ink p-8 text-paper">
                  <p className="eyebrow !text-paper/60">Work with me</p>
                  <p className="mt-3 text-2xl font-semibold tracking-tight">{service.h1.split(':')[0]}</p>
                  <p className="mt-3 leading-relaxed text-paper/70">{service.answer}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/services/${service.slug}`} className="btn bg-paper text-ink hover:bg-white">
                      See the service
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
