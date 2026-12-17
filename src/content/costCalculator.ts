// Figures for the cost calculator. Every market range comes from a published source listed in `sources`,
// the same ones the cost guides on this site cite. Starting prices are this site's own (src/content/services.ts).

export type Range = { min: number; max: number; plus?: boolean };

export type ProjectType = {
  id: 'website' | 'shopify' | 'webapp' | 'mobile';
  label: string;
  sizeLabel: string;
  sizes: string[];
  features: string[];
  /** Typical freelancer price band for this kind of project (INR). */
  freelancer: Range;
  freelancerNote: string;
  /** Typical agency price band (INR). */
  agency: Range;
  agencyNote: string;
  /** This site's starting prices (17 Dec 2026), also in src/content/pricing.ts. */
  from: { inr: number; usd: number };
  timeline: string;
  guide: { href: string; label: string };
  service: string;
};

export const projectTypes: ProjectType[] = [
  {
    id: 'website',
    label: 'Business website',
    sizeLabel: 'How many pages?',
    sizes: ['1 to 5 pages', '6 to 15 pages', '16 pages or more'],
    features: ['Custom design', 'Booking or appointments', 'Online payments', 'Blog', 'More than one language', 'Member login', 'CRM, WhatsApp or email integration'],
    freelancer: { min: 10000, max: 150000 },
    freelancerNote: 'Hostinger India: ₹10,000 to ₹40,000 for a small static site, ₹40,000 to ₹1,50,000 for a dynamic business site, from a freelancer',
    agency: { min: 50000, max: 150000 },
    agencyNote: 'Hostinger India: business site of 5 to 15 pages from an agency',
    from: { inr: 10000, usd: 500 },
    timeline: 'Small sites can go live in as little as two weeks.',
    guide: { href: '/blog/website-cost-in-india', label: 'Website cost in India (2026)' },
    service: 'business-websites',
  },
  {
    id: 'shopify',
    label: 'Shopify store',
    sizeLabel: 'How many products?',
    sizes: ['Up to 50 products', '50 to 500 products', 'More than 500 products'],
    features: ['Custom theme sections and design', 'Move from another platform', 'Subscriptions or bundles', 'Selling abroad in other currencies', 'Custom integration with your tools', 'Headless storefront'],
    freelancer: { min: 25000, max: 100000 },
    freelancerNote: 'Hostinger India: ₹25,000 to ₹1,00,000 for an online store from a freelancer',
    agency: { min: 150000, max: 400000, plus: true },
    agencyNote: 'Hostinger India: online store from an agency',
    from: { inr: 20000, usd: 800 },
    timeline: 'Usually 2 to 3 weeks; a simple store can go live in as little as two weeks.',
    guide: { href: '/blog/shopify-pricing-india', label: 'Shopify pricing in India' },
    service: 'shopify-development',
  },
  {
    id: 'webapp',
    label: 'Web app, MVP or SaaS',
    sizeLabel: 'How many types of user?',
    sizes: ['One type of user', 'Two types of user', 'Three or more'],
    features: ['Payments or subscriptions', 'AI features', 'Outside integrations (CRM, email, data)', 'Admin panel', 'Real-time chat or live updates', 'Custom design'],
    freelancer: { min: 80000, max: 250000, plus: true },
    freelancerNote: 'GoodFirms: ₹80,000 to ₹2,50,000 and more for small, clearly defined freelance builds',
    agency: { min: 250000, max: 1000000, plus: true },
    agencyNote: 'Hostinger India: custom web app or SaaS, freelancer or agency',
    from: { inr: 30000, usd: 1000 },
    timeline: 'Small projects can ship in as little as two weeks; a focused MVP is usually weeks, not months.',
    guide: { href: '/blog/how-much-does-an-mvp-cost', label: 'How much does it cost to build an MVP?' },
    service: 'mvp-development',
  },
  {
    id: 'mobile',
    label: 'Mobile app (iOS and Android)',
    sizeLabel: 'How many screens?',
    sizes: ['Up to 10 screens', '10 to 25 screens', 'More than 25 screens'],
    features: ['Payments', 'Chat', 'Maps or location', 'Video calls', 'AI features', 'A web version on the same back end'],
    freelancer: { min: 80000, max: 250000, plus: true },
    freelancerNote: 'GoodFirms: ₹80,000 to ₹2,50,000 and more for small, clearly defined freelance builds',
    agency: { min: 950000, max: 2140000 },
    agencyNote: 'GoodFirms: basic MVP app with one type of user, from an agency in India',
    from: { inr: 50000, usd: 1500 },
    timeline: 'Small projects can ship in as little as two weeks.',
    guide: { href: '/blog/app-development-cost-in-india', label: 'App development cost in India (2026)' },
    service: 'mobile-app-development',
  },
];

/** Yearly running costs, INR, from the same sources. */
export const running = {
  domain: { min: 500, max: 1500 },
  hostingSmall: { min: 2000, max: 8000 },
  maintenanceSite: { min: 1500, max: 10000 },
  maintenanceStore: { min: 10000, max: 25000 },
  shopifyBasicYear: 1499 * 12,
  shopifyBasicFee: 0.02,
  razorpayFee: 0.02,
  appMaintenance: { min: 0.15, max: 0.2 },
  appleUsdYear: 99,
  googlePlayUsdOnce: 25,
};

export const sources = [
  { name: 'Hostinger India: How much does a website cost in India (updated February 2026)', url: 'https://www.hostinger.com/in/tutorials/website-cost/' },
  { name: 'GoodFirms: App development cost in India (updated December 2026)', url: 'https://www.goodfirms.co/blog/app-development-cost-india' },
  { name: 'Shopify India: pricing (checked 16 December 2026)', url: 'https://www.shopify.com/in/pricing' },
  { name: 'Razorpay: payment gateway pricing and fees explained (updated December 2026)', url: 'https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/' },
  { name: 'Apple Developer Program: membership fee', url: 'https://developer.apple.com/programs/enroll/' },
  { name: 'Google Play Console Help: registration fee', url: 'https://support.google.com/googleplay/android-developer/answer/6112435' },
];

const round = (n: number) => Math.round(n / 5000) * 5000;

/**
 * Places an estimate inside the published freelancer band: the bigger the scope (size and number of features),
 * the higher in the band. It is a rough guide, not a quote.
 */
export function estimate(t: ProjectType, sizeIndex: number, featureCount: number) {
  const f = 0.5 * (sizeIndex / 2) + 0.5 * Math.min(featureCount, 4) / 4;
  const span = t.freelancer.max - t.freelancer.min;
  const low = round(t.freelancer.min + span * f * 0.75);
  const high = round(low + span * 0.25);
  return { low: Math.max(low, t.freelancer.min), high: Math.min(Math.max(high, low + 5000), t.freelancer.max), top: f >= 0.75 };
}

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
