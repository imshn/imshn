import { profile } from '@/content/site';
import CalendlyButton from './CalendlyButton';
import Guarantee from './Guarantee';

export default function Hero() {
  return (
    <section id="top" data-hero className="wrap pb-20 pt-20 md:pb-28 md:pt-28">
      <p className="eyebrow flex items-center gap-2">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        Available for new projects
      </p>

      <h1 className="mt-6 max-w-4xl text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.035em] text-ink sm:text-6xl md:text-[4.5rem]">
        Web apps, SaaS products and online stores, built properly.
      </h1>

      <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
        I&apos;m {profile.name}, a freelance full-stack developer who has been shipping production software with React, Next.js,
        Node.js and Python since 2020. I work with founders and businesses worldwide, from the first scope to launch and the
        features that come after.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href="#contact" className="btn btn-dark" data-magnetic>
          Start a project
        </a>
        <a href="#work" className="btn btn-light">
          See my work
        </a>
        <CalendlyButton className="btn btn-light">Book a call</CalendlyButton>
      </div>
      <Guarantee className="mt-5" />

      <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
        <div>
          <dt className="eyebrow">Education</dt>
          <dd className="mt-2 text-[15px] text-ink">IIT Madras, BS in Data Science</dd>
        </div>
        <div>
          <dt className="eyebrow">Experience</dt>
          <dd className="mt-2 text-[15px] text-ink">6+ years, shipping since 2020</dd>
        </div>
        <div>
          <dt className="eyebrow">Works</dt>
          <dd className="mt-2 text-[15px] text-ink">Remotely, {profile.timezone}</dd>
        </div>
      </dl>
    </section>
  );
}
