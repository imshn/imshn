import Link from 'next/link';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import FaqList from '@/components/site/FaqList';
import JsonLd from '@/components/site/JsonLd';
import CostCalculator from '@/components/site/CostCalculator';
import EmbedCode from '@/components/site/EmbedCode';
import { Contact } from '@/components/site/About';
import { sources } from '@/content/costCalculator';
import { qualityFaq } from '@/content/pricing';
import { breadcrumbNode, faqNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const path = '/tools/website-cost-calculator';
const title = 'Website and app cost calculator (India, 2026)';
const description =
  'Free calculator for what a website, Shopify store, web app or mobile app costs in India in 2026: my price next to freelancer and agency ranges, plus yearly running costs, from published sources.';
const updated = '2026-12-17';

export const metadata = pageMetadata({
  title: 'Website Cost Calculator India (2026): Website, Shopify Store, App',
  description,
  path,
});

const faqs = [
  {
    q: 'How much does a website cost in India in 2026?',
    a: 'Hostinger India puts a small static website from a freelancer at ₹10,000 to ₹40,000 and a dynamic business site at ₹40,000 to ₹1,50,000, before GST. Domain, hosting and maintenance add about ₹4,000 to ₹19,500 a year.',
  },
  {
    q: 'How much does a Shopify store cost to build in India?',
    a: 'A freelancer-built online store typically costs ₹25,000 to ₹1,00,000 and an agency-built one ₹1,50,000 to ₹4,00,000 or more, according to Hostinger India. Shopify Basic then costs ₹1,499 a month billed yearly, plus apps and payment fees.',
  },
  {
    q: 'How much does an app cost in India?',
    a: 'GoodFirms puts small, clearly defined freelance app builds at ₹80,000 to ₹2,50,000 and more, and a basic MVP from an agency at ₹9,50,000 to ₹21,40,000. Plan for 15 to 20% of the build price a year in maintenance.',
  },
  {
    q: 'What do you charge?',
    a: 'My starting prices are ₹10,000 for a business website of 5 to 10 pages, ₹20,000 for a Shopify store, ₹30,000 for a web app or MVP, ₹50,000 for a mobile app and ₹15,000 to ₹20,000 per n8n automation workflow. For clients abroad: $500, $800, $1,000, $1,500 and $500 per workflow. The final fixed price depends on your scope.',
  },
  qualityFaq,
  {
    q: 'Is the calculator result a quote?',
    a: 'No. It places a rough estimate inside published market ranges based on the size and features you choose. A real price needs a written scope; I give a fixed quote after a short call.',
  },
];

const embedCode = `<iframe src="${siteUrl}${path}/embed" title="Website cost calculator (India)" width="100%" height="980" style="border:0;max-width:960px" loading="lazy"></iframe>
<p>Website cost calculator by <a href="${siteUrl}${path}">Mohammed Shahnawaz</a></p>`;

export default function CostCalculatorPage() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Cost calculator', path },
  ];
  const data = graph(
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}${path}#app`,
      name: title,
      url: `${siteUrl}${path}`,
      description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      inLanguage: 'en',
      dateModified: updated,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      author: { '@id': ids.person },
      publisher: { '@id': ids.person },
      citation: sources.map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
    },
    faqNode(faqs, path),
    personNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <header data-hero className="wrap pb-10 pt-14 md:pt-20">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[3.25rem]">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
            Pick what you are building, its size and the features it needs. You see my price first, then the typical freelancer and agency price in India, what it costs to run each year, and where every figure comes from. Free, no sign-up.
          </p>
        </header>

        <section className="wrap pb-16 md:pb-24" aria-label="Calculator">
          <CostCalculator />
        </section>

        <section className="border-t border-line">
          <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:py-20">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">How the estimate works</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">
                My starting price for each project type is shown first. Each type also has a published price range for freelancers and one for agencies, and the calculator places the freelancer estimate inside that range: the more pages, products, users or screens, and the more features you tick, the higher it sits. Running costs add up the published yearly ranges for domain, hosting, Shopify and maintenance.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">
                It is a guide for budgeting, not a quote. A fixed price needs a written list of pages and features. More detail is in the guides on{' '}
                <Link href="/blog/website-cost-in-india" className="underline underline-offset-4">website cost</Link>,{' '}
                <Link href="/blog/shopify-pricing-india" className="underline underline-offset-4">Shopify pricing</Link> and{' '}
                <Link href="/blog/app-development-cost-in-india" className="underline underline-offset-4">app development cost</Link>.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">Add this calculator to your site</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">Free to use on your blog or website. Paste this code where you want it to appear.</p>
              <EmbedCode code={embedCode} />
            </div>
          </div>
        </section>

        <FaqList faqs={faqs} title="Common questions." />

        <section className="border-t border-line">
          <div className="wrap py-14">
            <h2 className="text-xl font-semibold tracking-tight text-ink">Sources</h2>
            <ul className="mt-4 space-y-2">
              {sources.map((s) => (
                <li key={s.url} className="text-[15px] leading-relaxed text-ink/80">
                  <a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-ink">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">Figures last checked 17 December 2026. Prices are before GST unless stated.</p>
          </div>
        </section>
        <Contact />
      </main>
      <JsonLd data={data} />
    </>
  );
}
