import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { clientSites, featured, type Project } from '@/content/site';

function SpecPanel({ project }: { project: Project }) {
  const spec = project.spec!;
  return (
    <div className="spec-panel relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#111214] p-6 text-[#EDEDEC] sm:p-8">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8A87]">
        <span>{spec.label}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#3A3B3E]" />
          <span className="h-2 w-2 rounded-full bg-[#3A3B3E]" />
          <span className="h-2 w-2 rounded-full bg-[#3A3B3E]" />
        </span>
      </div>
      <p className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">{project.name}</p>
      <ul className="space-y-1.5 font-mono text-[12px] text-[#B5B5B2] sm:text-[13px]">
        {spec.lines.map((line) => (
          <li key={line}>
            <span className="mr-2 text-accent-light" aria-hidden="true">
              ›
            </span>
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.code && !project.extra) return null;
  return (
    <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {project.liveLabel ?? 'View live'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
        </a>
      )}
      {project.extra && (
        <a href={project.extra.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
          {project.extra.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
        </a>
      )}
      {project.code && (
        <a href={project.code} target="_blank" rel="noopener noreferrer" className="link-arrow">
          Source code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="border-t border-line bg-white">
      <div className="wrap py-24 md:py-32">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title mt-4">Products I&apos;ve designed, built and shipped.</h2>
          </div>
          <p className="max-w-sm text-muted">
            Every project here was built by me, end to end. Happy to walk you through any of them on a call.
          </p>
        </div>

        <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
          {featured.map((project, i) => (
            <article
              key={project.slug}
              className="grid items-center gap-10 md:grid-cols-12 md:gap-14"
              aria-labelledby={`${project.slug}-title`}
            >
              <div data-parallax className={`md:col-span-7 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                {project.image ? (
                  <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_1px_0_rgba(0,0,0,0.04),0_24px_48px_-24px_rgba(0,0,0,0.18)]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? ''}
                      width={project.imageSize?.[0] ?? 1440}
                      height={project.imageSize?.[1] ?? 900}
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="h-auto w-full"
                      priority={i === 0}
                    />
                  </div>
                ) : (
                  <SpecPanel project={project} />
                )}
              </div>

              <div data-stagger className="md:col-span-5">
                <p className="eyebrow">
                  {String(i + 1).padStart(2, '0')} · {project.kind}
                </p>
                <h3 id={`${project.slug}-title`} className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink">
                  {project.name}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
                <ul className="mt-6 space-y-3">
                  {project.built.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                      <span className="mt-[9px] h-1 w-3 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {project.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                <ProjectLinks project={project} />
                <Link href={`/work/${project.slug}`} className="mt-5 inline-flex text-sm font-medium text-accent underline underline-offset-4">
                  Read the {project.name} case study
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-28 border-t border-line pt-16 md:mt-36">
          <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Client websites</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">
                Websites built for real businesses.
              </h3>
            </div>
          </div>
          <div data-stagger className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {clientSites.map((site) => (
              <a
                key={site.name}
                href={site.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl focus-visible:outline-none"
              >
                <div className="overflow-hidden rounded-xl border border-line bg-paper">
                  <Image
                    src={site.image}
                    alt={`${site.name} website home page`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                <p className="eyebrow mt-5">{site.kind}</p>
                <p className="mt-2 flex items-center gap-1.5 text-lg font-semibold tracking-tight text-ink">
                  {site.name}
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{site.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
