import Link from 'next/link';
import { fmtRange, myInr, prices, proofLinks, qualityFaq, usd } from '@/content/pricing';

/** Starting prices, shown first, next to typical freelancer and agency prices in India. */
export default function Pricing({ id = 'pricing' }: { id?: string }) {
  return (
    <section id={id} className="border-t border-line">
      <div className="wrap py-24 md:py-32">
        <p data-reveal className="eyebrow">Pricing</p>
        <h2 data-reveal className="section-title mt-4 max-w-3xl">My starting prices, next to what freelancers and agencies charge.</h2>
        <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Starting prices for a small, clearly defined project. The final fixed price depends on your scope, and you see it in writing before any work starts.
        </p>

        <div data-reveal className="mt-12 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <caption className="sr-only">Starting prices compared with typical freelancer and agency prices in India</caption>
            <thead>
              <tr className="border-b border-line text-sm text-muted">
                <th scope="col" className="px-6 py-4 font-medium">Project</th>
                <th scope="col" className="bg-ink px-6 py-4 font-medium text-paper">My price in India</th>
                <th scope="col" className="bg-ink px-6 py-4 font-medium text-paper">My price abroad</th>
                <th scope="col" className="px-6 py-4 font-medium">Typical freelancer in India</th>
                <th scope="col" className="px-6 py-4 font-medium">Typical agency in India</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <th scope="row" className="px-6 py-5 align-top font-normal">
                    <Link href={`/services/${p.slug}`} className="font-semibold text-ink hover:underline hover:underline-offset-4">
                      {p.name}
                    </Link>{' '}
                    <span className="mt-1 block text-sm text-muted">{p.detail}</span>
                  </th>
                  <td className="bg-ink/[0.04] px-6 py-5 align-top text-lg font-semibold text-ink">
                    From {myInr(p)}
                    {p.unit && <> <span className="block text-sm font-normal text-muted">{p.unit}</span></>}
                  </td>
                  <td className="bg-ink/[0.04] px-6 py-5 align-top text-lg font-semibold text-ink">
                    From {usd(p.usd)}
                    {p.unit && <> <span className="block text-sm font-normal text-muted">{p.unit}</span></>}
                  </td>
                  <td className="px-6 py-5 align-top text-ink/80">{p.freelancer ? fmtRange(p.freelancer) : 'Varies by workflow'}</td>
                  <td className="px-6 py-5 align-top text-ink/80">{p.agency ? fmtRange(p.agency) : 'Varies by workflow'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Freelancer and agency ranges: Hostinger India (2026) for websites and stores, GoodFirms (December 2026) for apps. Prices are before GST. Try the{' '}
          <Link href="/tools/website-cost-calculator" className="underline underline-offset-4">
            cost calculator
          </Link>{' '}
          for your own project.
        </p>

        <div data-reveal className="mt-14 grid gap-8 rounded-2xl bg-ink p-8 text-paper md:grid-cols-12 md:p-10">
          <h3 className="text-xl font-semibold tracking-tight md:col-span-4">{qualityFaq.q}</h3>
          <div className="md:col-span-8">
            <p className="leading-relaxed text-paper/80">{qualityFaq.a}</p>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              {proofLinks.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener" className="underline underline-offset-4">
                  {l.name}
                </a>
              ))}
              <a href="/#contact" className="underline underline-offset-4">
                Get a fixed quote
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
