import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import JsonLd from '@/components/site/JsonLd';
import { Contact } from '@/components/site/About';
import { featured, profile } from '@/content/site';
import { getService } from '@/content/services';
import { projectServices } from '@/content/work';
import { caseCtas, caseStudies } from '@/content/caseStudies';
import TrackedLink from '@/components/site/TrackedLink';
import Guarantee from '@/components/site/Guarantee';
import { breadcrumbNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

const getProject = (slug: string) => featured.find((p) => p.slug === slug);
const kindOf = (kind: string) => kind.replace(', in progress', '');
const inProgress = (kind: string) => kind.includes('in progress');
/** "Shopify store" -> "a Shopify store", "AI SaaS product" -> "an AI SaaS product", "Desktop app" -> "a desktop app". */
function withArticle(kind: string) {
  const k = kindOf(kind);
  const first = k.split(' ')[0];
  const keepCase = /^[A-Z]{2,}/.test(first) || ['Shopify'].includes(first);
  const text = keepCase ? k : k.charAt(0).toLowerCase() + k.slice(1);
  return `${/^[AEIOU]/i.test(text) ? 'an' : 'a'} ${text}`;
}

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name}: ${kindOf(p.kind)} Case Study | Mohammed Shahnawaz`,
    description: p.summary,
    path: `/work/${p.slug}`,
    image: `/work/${p.slug}/opengraph-image`,
  });
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const path = `/work/${p.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: p.name, path },
  ];
  const services = (projectServices[p.slug] ?? []).map(getService).filter(Boolean);
  const story = caseStudies[p.slug] ?? [];
  const cta = caseCtas[p.slug];
  const others = featured.filter((o) => o.slug !== p.slug).slice(0, 3);

  const data = graph(
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}${path}#page`,
      url: `${siteUrl}${path}`,
      name: `${p.name}: ${kindOf(p.kind)} case study`,
      isPartOf: { '@id': ids.website },
      mainEntity: { '@id': `${siteUrl}${path}#work` },
    },
    {
      '@type': 'CreativeWork',
      '@id': `${siteUrl}${path}#work`,
      name: p.name,
      genre: p.kind,
      description: p.summary,
      creator: { '@id': ids.person },
      keywords: p.stack.join(', '),
      ...(p.image ? { image: `${siteUrl}${p.image}` } : {}),
      ...(p.live ? { url: p.live } : {}),
      ...(p.code ? { codeRepository: p.code } : {}),
    },
    personNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <article>
          <section data-hero className="wrap pb-14 pt-14 md:pt-20">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow mt-8">{p.kind}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-6xl">
              {p.name}
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-relaxed text-ink">
              {p.name} is {withArticle(p.kind)} that I, Mohammed Shahnawaz,{' '}
              {p.builtFor ? `built at ${p.builtFor}` : inProgress(p.kind) ? 'am building (still in progress)' : 'built end to end'}. {p.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  {p.liveLabel ?? 'View live'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {p.extra && (
                <a href={p.extra.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  {p.extra.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {p.code && (
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  Source code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </section>
          {p.image && (
            <div className="wrap">
              <Image
                src={p.image}
                alt={p.imageAlt ?? ''}
                width={p.imageSize?.[0] ?? 1440}
                height={p.imageSize?.[1] ?? 900}
                sizes="(min-width: 1160px) 1080px, 100vw"
                priority
                className="h-auto w-full rounded-2xl border border-line"
              />
            </div>
          )}
          {story.length > 0 && (
            <section className="wrap pt-16 md:pt-20">
              <div className="max-w-3xl space-y-12">
                {story.map((sec) => (
                  <div key={sec.heading}>
                    <h2 className="text-2xl font-semibold tracking-tight text-ink">{sec.heading}</h2>
                    {sec.paragraphs.map((para) => (
                      <p key={para.slice(0, 40)} className="mt-4 text-lg leading-relaxed text-ink">
                        {para}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}
          {cta && (
            <section className="wrap pt-12">
              <div className="max-w-3xl rounded-2xl border border-line bg-white p-8 md:p-10">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">{cta.heading}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink">{cta.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <TrackedLink
                    method="whatsapp"
                    href={`${profile.whatsapp.split('?')[0]}?text=${encodeURIComponent(cta.whatsappText)}`}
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
                {cta.guide && (
                  <p className="mt-5 text-[15px] text-muted">
                    Planning a budget? Read{' '}
                    <Link href={cta.guide.href} className="underline underline-offset-4 hover:text-ink">
                      {cta.guide.label}
                    </Link>
                    .
                  </p>
                )}
              </div>
            </section>
          )}
          <section data-stagger className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-24">
            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">What I built</h2>
              <ul className="mt-6 space-y-4">
                {p.built.map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink">
                    <span className="mt-[13px] h-1 w-3 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Tech stack</h2>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                {p.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              {services.length > 0 && (
                <>
                  <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">Need something like this?</h2>
                  <ul className="mt-5 space-y-3">
                    {services.map((s) => (
                      <li key={s!.slug}>
                        <Link href={`/services/${s!.slug}`} className="link-arrow font-medium">
                          {s!.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        </article>
        <section className="border-t border-line bg-white">
          <div className="wrap py-16 md:py-20">
            <p className="eyebrow">More work</p>
            <ul data-stagger className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/work/${o.slug}`} className="text-xl font-semibold tracking-tight text-ink hover:underline hover:underline-offset-4">
                    {o.name}
                  </Link>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{o.kind}</p>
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
