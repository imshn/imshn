import Link from 'next/link';
import { process, services } from '@/content/site';

export function Services() {
  return (
    <section id="services" className="border-t border-line">
      <div className="wrap py-24 md:py-32">
        <p data-reveal className="eyebrow">Services</p>
        <h2 data-reveal className="section-title mt-4 max-w-3xl">One developer for the whole build, front end to database.</h2>
        <div data-reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="bg-paper p-8">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                <Link href={`/services/${s.slug}`} className="hover:underline hover:underline-offset-4">
                  {s.title}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
              <ul className="mt-6 space-y-2 font-mono text-[12.5px] text-ink/80">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="link-arrow mt-6 text-sm font-medium">
                Learn more<span className="sr-only"> about {s.title}</span>
              </Link>
            </div>
          ))}
          <div className="flex flex-col justify-between bg-ink p-8 text-paper">
            <p className="text-lg font-semibold tracking-tight">Not sure what you need?</p>
            <p className="mt-3 text-[15px] leading-relaxed text-paper/70">
              Send me the problem, not the spec. I&apos;ll reply with a plan and a price.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 text-sm font-medium">
              <a href="/#contact" className="underline underline-offset-4">
                Get in touch
              </a>
              <Link href="/services" className="underline underline-offset-4">
                See all services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="border-t border-line bg-white">
      <div className="wrap py-24 md:py-32">
        <p data-reveal className="eyebrow">How I work</p>
        <h2 data-reveal className="section-title mt-4 max-w-3xl">Clear scope, fixed prices and progress you can see.</h2>
        <ol data-stagger className="mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          {process.map((step, i) => (
            <li key={step.title} className="border-t border-ink pt-6">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
