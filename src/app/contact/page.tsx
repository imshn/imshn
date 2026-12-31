import Link from 'next/link';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import JsonLd from '@/components/site/JsonLd';
import { Contact } from '@/components/site/About';
import { servicePages } from '@/content/services';
import { profile } from '@/content/site';
import { breadcrumbNode, businessNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';
import Guarantee from '@/components/site/Guarantee';

const path = '/contact';
const title = 'Contact Mohammed Shahnawaz | Hire a Freelance Developer';
const description =
  'Contact Mohammed Shahnawaz, freelance full-stack developer, about a web app, SaaS, Shopify store, website, mobile app or AI automation. Fixed quotes after a short call.';

export const metadata = pageMetadata({ title, description, path });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path },
];

const steps = [
  'You send a few lines about the product, your timeline and your budget, or book a free 30-minute call.',
  'I come back with questions, then a plan and a fixed quote.',
  'You get a written scope and a fixed price before any work starts.',
  'Once we start, you get a live preview link from the first day and written updates every one to two days.',
];

export default function ContactPage() {
  const priced = servicePages.filter((s) => s.pricing);
  const data = graph(
    {
      '@type': 'ContactPage',
      '@id': `${siteUrl}${path}#page`,
      url: `${siteUrl}${path}`,
      name: title,
      description,
      isPartOf: { '@id': ids.website },
      mainEntity: { '@id': ids.person },
      about: { '@id': ids.business },
    },
    personNode,
    businessNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <section data-hero className="wrap pb-16 pt-14 md:pb-20 md:pt-20">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-6xl">
            Contact me about your project.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-ink">
            I&apos;m Mohammed Shahnawaz, a freelance full-stack developer. To start a project, use the form below, book a
            free 30-minute call, or message me on WhatsApp. You can also email me directly at{' '}
            <a href={`mailto:${profile.email}`} className="font-medium underline underline-offset-4">
              {profile.email}
            </a>
            . Every project gets a written scope and a fixed quote before work starts.
          </p>
          <a href="#contact" className="btn btn-dark mt-8">
            Go to the form
          </a>
          <Guarantee className="mt-5" />
        </section>

        <section className="border-t border-line bg-white">
          <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-24">
            <div data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">What happens after you get in touch</h2>
              <ol className="mt-6 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4 text-lg leading-relaxed text-ink/85">
                    <span className="font-mono text-sm leading-[1.9] text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Starting prices</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {priced.map((s) => (
                  <li key={s.slug} className="py-4">
                    <Link href={`/services/${s.slug}`} className="link-arrow font-medium">
                      {s.name}
                    </Link>
                    <p className="mt-1 text-[15px] text-muted">{s.pricing!.line}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <JsonLd data={data} />
    </>
  );
}
