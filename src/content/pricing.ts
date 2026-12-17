// Starting prices (confirmed 17 Dec 2026) and the market ranges they are compared with.
// Market ranges come from the published sources listed in src/content/costCalculator.ts.

export type Range = { min: number; max: number; plus?: boolean };

export type PriceRow = {
  id: 'website' | 'shopify' | 'webapp' | 'mobile' | 'automation';
  name: string;
  detail: string;
  slug: string;
  inr: number;
  /** Upper end when the starting price is a band (automation). */
  inrMax?: number;
  usd: number;
  unit?: string;
  /** Typical freelancer and agency prices in India, when a published range exists. */
  freelancer?: Range;
  agency?: Range;
};

export const prices: PriceRow[] = [
  {
    id: 'website',
    name: 'Business website',
    detail: '5 to 10 pages, any site that is not an online store',
    slug: 'business-websites',
    inr: 10000,
    usd: 500,
    freelancer: { min: 10000, max: 40000 },
    agency: { min: 50000, max: 150000 },
  },
  {
    id: 'shopify',
    name: 'Shopify store',
    detail: 'Store setup, theme and custom sections',
    slug: 'shopify-development',
    inr: 20000,
    usd: 800,
    freelancer: { min: 25000, max: 100000 },
    agency: { min: 150000, max: 400000, plus: true },
  },
  {
    id: 'webapp',
    name: 'Web app or MVP',
    detail: 'First working version of a SaaS, portal or dashboard',
    slug: 'mvp-development',
    inr: 30000,
    usd: 1000,
    freelancer: { min: 80000, max: 250000, plus: true },
    agency: { min: 250000, max: 1000000, plus: true },
  },
  {
    id: 'mobile',
    name: 'Mobile app',
    detail: 'iOS and Android in React Native',
    slug: 'mobile-app-development',
    inr: 50000,
    usd: 1500,
    freelancer: { min: 80000, max: 250000, plus: true },
    agency: { min: 950000, max: 2140000 },
  },
  {
    id: 'automation',
    name: 'AI automation (n8n)',
    detail: 'Per workflow, depending on how many apps and steps it connects',
    slug: 'ai-automation',
    inr: 15000,
    inrMax: 20000,
    usd: 500,
    unit: 'per workflow',
  },
];

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
export const fmtRange = (r: Range) => `${inr(r.min)} to ${inr(r.max)}${r.plus ? '+' : ''}`;
export const myInr = (p: PriceRow) => (p.inrMax ? `${inr(p.inr)} to ${inr(p.inrMax)}` : inr(p.inr));

export const proofLinks = [
  { name: 'MAKE MINE', url: 'https://makemine.in' },
  { name: 'PitchGenie', url: 'https://pitchgenie-nu.vercel.app' },
  { name: 'TopEdge Mediaworks', url: 'https://www.topedgemediaworks.in' },
];

/** The answer to "why cheaper, and is the quality OK?". Used on the home page, services, the calculator and FAQs. */
export const qualityFaq = {
  q: 'Why are your prices lower than agencies and other freelancers? Is the quality lower?',
  a: 'No. I use AI coding tools to write the repetitive parts of the code faster, then I review and test every line myself, drawing on 6+ years of building with React, Next.js, Node.js and Shopify, so what you get is tested, fast and built to scale. I also work alone, so you are not paying for account managers, a sales team or an office. Every project starts with a written scope and a fixed price, and you can check my live work, such as MAKE MINE and PitchGenie, before you decide.',
};
