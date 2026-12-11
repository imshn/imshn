import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Work from '@/components/site/Work';
import { Process, Services } from '@/components/site/Services';
import { About, Contact } from '@/components/site/About';
import { profile } from '@/content/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Full-stack developer',
  url: 'https://imshn.vercel.app',
  email: `mailto:${profile.email}`,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Technology Madras' },
  knowsAbout: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'Shopify', 'SaaS development', 'AI integration'],
  sameAs: [profile.github, profile.linkedin, profile.upwork],
};

export default function HomePage() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
