import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import JsonLd from '@/components/site/JsonLd';
import CalendlyButton from '@/components/site/CalendlyButton';
import { Contact } from '@/components/site/About';
import { experience, featured, profile } from '@/content/site';
import { servicePages } from '@/content/services';
import { breadcrumbNode, businessNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const path = '/about';
const title = 'About Mohammed Shahnawaz | Freelance Full-Stack Developer';
const description =
  'Mohammed Shahnawaz (Shaan), freelance full-stack developer and software engineer: 6+ years of experience, IIT Madras BS in Data Science. Web apps, SaaS, Shopify and mobile apps.';

export const metadata = pageMetadata({ title, description, path });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path },
];

const facts = [
  { label: 'Name', value: 'Mohammed Shahnawaz (Shaan)' },
  { label: 'Role', value: 'Freelance full-stack developer' },
  { label: 'Experience', value: '6+ years, shipping production software since 2020' },
  { label: 'Education', value: 'BS in Data Science and Applications, IIT Madras' },
  { label: 'Works', value: `Remotely from India, ${profile.timezone}, with clients worldwide` },
  { label: 'Stack', value: 'Next.js, React, Vue.js, Angular, TypeScript, Node.js, Python, FastAPI, Go, Rust, PostgreSQL, Shopify, React Native, Flutter' },
];

export default function AboutPage() {
  const data = graph(
    {
      '@type': 'AboutPage',
      '@id': `${siteUrl}${path}#page`,
      url: `${siteUrl}${path}`,
      name: title,
      description,
      isPartOf: { '@id': ids.website },
      mainEntity: { '@id': ids.person },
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
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-6xl">
                I&apos;m Mohammed Shahnawaz, a freelance full-stack developer.
              </h1>
              <p className="mt-7 max-w-2xl text-xl leading-relaxed text-ink">
                I build web apps, SaaS products, AI features, Shopify stores, business websites and React Native apps for
                founders and businesses in India, the US, the UK, the Gulf and elsewhere. Most people call me Shaan.
              </p>
            </div>
            <div className="md:col-span-4">
              <div className="w-48 overflow-hidden rounded-2xl border border-line md:ml-auto md:w-64">
                <Image src="/work/shahnawaz.webp" alt={`Portrait of ${profile.name}`} width={640} height={640} sizes="256px" priority className="h-auto w-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-white">
          <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-24">
            <div data-reveal className="space-y-5 text-lg leading-relaxed text-ink/85 md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">How I got here</h2>
              <p>
                I have been shipping production software since 2020: React and Next.js front ends, Node.js and Python back
                ends, and the databases and integrations behind them. I work as a software engineer at Umber, and before
                that I was a full stack developer at Pragiti.
              </p>
              <p>
                Alongside work I studied for a BS in Data Science and Applications at IIT Madras, which is where my
                interest in AI features comes from. That shows in products like PitchGenie, an AI outreach SaaS I built end
                to end.
              </p>
              <h2 className="pt-6 text-2xl font-semibold tracking-tight text-ink">How I work with clients</h2>
              <p>
                I start every project by asking what the business needs, then cut anything that doesn&apos;t serve it. You
                get a written scope and a fixed price before any work starts, a live preview link from the first day,
                written updates every one to two days, and code that lives in your own accounts. You work directly with
                me, not an account manager.
              </p>
            </div>
            <div className="md:col-span-5">
              <dl data-stagger className="divide-y divide-line border-y border-line">
                {facts.map((f) => (
                  <div key={f.label} className="grid gap-1 py-4">
                    <dt className="eyebrow">{f.label}</dt>
                    <dd className="text-[15px] text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <h2 className="eyebrow mt-10">Experience</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {experience.map((e) => (
                  <li key={e.place} className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                    <span className="font-medium text-ink">{e.place}</span>
                    <span className="text-muted">{e.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-24">
            <div data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">What I build</h2>
              <ul className="mt-6 space-y-3">
                {servicePages.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="link-arrow text-lg font-medium">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Selected work</h2>
              <ul className="mt-6 space-y-3">
                {featured.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="link-arrow text-lg font-medium">
                      {p.name}
                    </Link>
                    <span className="ml-2 text-muted">{p.kind}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-dark" data-magnetic>
                  Start a project
                </a>
                <CalendlyButton className="btn btn-light">Book a call</CalendlyButton>
              </div>
              <ul className="mt-8 flex flex-wrap gap-6 text-sm">
                {[
                  { href: profile.github, label: 'GitHub' },
                  { href: profile.linkedin, label: 'LinkedIn' },
                  { href: profile.x, label: 'X' },
                  ...(profile.upworkActive ? [{ href: profile.upwork, label: 'Upwork' }] : []),
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer me" className="inline-flex items-center gap-1 text-muted hover:text-ink">
                      {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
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
