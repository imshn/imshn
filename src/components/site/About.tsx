import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { servicePages } from '@/content/services';
import { posts } from '@/content/posts';
import { featured } from '@/content/site';
import { experience, profile } from '@/content/site';
import ContactForm from './ContactForm';
import TrackedLink from './TrackedLink';
import CalendlyButton from './CalendlyButton';

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <div data-reveal className="md:col-span-4">
          <p className="eyebrow">About</p>
          <div className="mt-6 w-40 overflow-hidden rounded-2xl border border-line md:w-56">
            <Image
              src="/work/shahnawaz.webp"
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              sizes="224px"
              className="h-auto w-full"
            />
          </div>
        </div>
        <div data-stagger className="md:col-span-8">
          <h2 className="section-title">I build software the way a product owner would want it built.</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Since 2020 I&apos;ve worked as a software engineer, shipping React and Next.js front ends, Node.js and
              Python back ends, and the databases and integrations behind them. Alongside that, I studied data science
              at IIT Madras, which is where my interest in AI features comes from.
            </p>
            <p>
              I start every project by asking what the business needs, then cut anything that doesn&apos;t serve it.
              You work directly with me, and you always know what&apos;s done, what&apos;s next and what it costs.
            </p>
          </div>
          <dl className="mt-12 divide-y divide-line border-y border-line">
            {experience.map((e) => (
              <div key={e.place} className="flex flex-col justify-between gap-1 py-4 sm:flex-row">
                <dt className="font-medium text-ink">{e.place}</dt>
                <dd className="text-muted">{e.role}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="link-arrow mt-8 text-sm font-medium">
            More about me
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry')}`;
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="wrap py-24 md:py-32">
        <p data-reveal className="eyebrow !text-paper/60">Contact</p>
        <h2 data-reveal className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">
          Tell me what you&apos;re building.
        </h2>
        <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
          A few lines about the product, your timeline and your budget is enough. I&apos;ll reply within 24 hours
          with questions, a plan and a fixed quote.
        </p>
        <div data-stagger className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm />
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow !text-paper/60">Prefer to talk?</p>
            <p className="mt-3 text-paper/70">
              Pick a time for a free 30-minute call. We&apos;ll go through scope, timeline and budget.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <CalendlyButton className="btn bg-paper text-ink hover:bg-white" />
              <TrackedLink method="email" href={mailto} className="btn btn-outline-light">
                Email {profile.email}
              </TrackedLink>
              <TrackedLink
                method="whatsapp"
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                Message on WhatsApp
              </TrackedLink>
              {profile.upworkActive && (
                <TrackedLink
                  method="upwork"
                  href={profile.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  Hire me on Upwork
                </TrackedLink>
              )}
            </div>
          </div>
        </div>
        <nav aria-label="Footer" className="mt-20 grid gap-10 border-t border-paper/15 pt-12 text-sm sm:grid-cols-3">
          <div>
            <p className="eyebrow !text-paper/50">Services</p>
            <ul className="mt-4 space-y-2.5">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-paper/70 transition-colors hover:text-paper">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-paper/50">Work</p>
            <ul className="mt-4 space-y-2.5">
              {featured.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="text-paper/70 transition-colors hover:text-paper">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/work" className="text-paper/70 transition-colors hover:text-paper">
                  All work and client websites
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-paper/50">Guides</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/tools/website-cost-calculator" className="text-paper/70 transition-colors hover:text-paper">
                  Website and app cost calculator
                </Link>
              </li>
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="text-paper/70 transition-colors hover:text-paper">
                    {p.title.split(':')[0]}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-paper/70 transition-colors hover:text-paper">
                  All posts
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-paper/70 transition-colors hover:text-paper">
                  About me
                </Link>
              </li>
            </ul>
          </div>
        </nav>
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-paper/15 pt-8 text-sm text-paper/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Working remotely with clients worldwide.
          </p>
          <ul className="flex gap-6">
            {[
              { href: profile.github, label: 'GitHub' },
              { href: profile.linkedin, label: 'LinkedIn' },
              { href: profile.x, label: 'X' },
              ...(profile.upworkActive ? [{ href: profile.upwork, label: 'Upwork' }] : []),
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-paper"
                >
                  {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
