import type { Metadata } from 'next';
import CostCalculator from '@/components/site/CostCalculator';
import { siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Website cost calculator (India)',
  robots: { index: false, follow: true },
  alternates: { canonical: '/tools/website-cost-calculator' },
};

/** Calculator only, for other sites to embed in an iframe. */
export default function CostCalculatorEmbed() {
  return (
    <main className="p-4 md:p-6">
      <CostCalculator embed />
      <p className="mt-4 text-sm text-muted">
        Calculator by{' '}
        <a href={`${siteUrl}/tools/website-cost-calculator`} target="_blank" rel="noopener" className="underline underline-offset-4">
          Mohammed Shahnawaz
        </a>
        . Figures from Hostinger India, GoodFirms and Shopify India, checked December 2026.
      </p>
    </main>
  );
}
