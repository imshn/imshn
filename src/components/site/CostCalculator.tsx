'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { estimate, inr, projectTypes, running } from '@/content/costCalculator';
import { trackEvent } from '@/lib/analytics';
import { siteUrl } from '@/lib/seo';
import { profile } from '@/content/site';
import TrackedLink from '@/components/site/TrackedLink';

const fmtRange = (min: number, max: number, plus?: boolean) => `${inr(min)} to ${inr(max)}${plus ? '+' : ''}`;

export default function CostCalculator({ embed = false }: { embed?: boolean }) {
  const [typeId, setTypeId] = useState(projectTypes[0].id);
  const [size, setSize] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [sales, setSales] = useState('');
  const used = useRef(false);

  const t = projectTypes.find((p) => p.id === typeId)!;
  const est = useMemo(() => estimate(t, size, picked.length), [t, size, picked.length]);

  useEffect(() => {
    if (used.current) return;
    if (size > 0 || picked.length > 0 || typeId !== projectTypes[0].id) {
      used.current = true;
      trackEvent('calculator_used', { calculator: 'website_cost', embed });
    }
  }, [size, picked.length, typeId, embed]);

  const chooseType = (id: typeof typeId) => {
    setTypeId(id);
    setSize(0);
    setPicked([]);
  };
  const toggle = (f: string) => setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));

  // Yearly running costs for the chosen type.
  const yearly = (() => {
    if (t.id === 'website') {
      const rows = [
        ['Domain (.com or .in)', running.domain],
        ['Hosting, small business site', running.hostingSmall],
        ['Maintenance by a freelancer', running.maintenanceSite],
      ] as const;
      const min = rows.reduce((a, [, r]) => a + r.min, 0);
      const max = rows.reduce((a, [, r]) => a + r.max, 0);
      return { rows: rows.map(([l, r]) => [l, fmtRange(r.min, r.max)]), total: fmtRange(min, max), note: picked.includes('Online payments') ? 'Payment gateways also charge about 2 to 3% per transaction.' : '' };
    }
    if (t.id === 'shopify') {
      const rows: [string, string][] = [
        ['Shopify Basic, billed yearly', inr(running.shopifyBasicYear)],
        ['Domain', fmtRange(running.domain.min, running.domain.max)],
        ['Maintenance by a freelancer', fmtRange(running.maintenanceStore.min, running.maintenanceStore.max)],
      ];
      const min = running.shopifyBasicYear + running.domain.min + running.maintenanceStore.min;
      const max = running.shopifyBasicYear + running.domain.max + running.maintenanceStore.max;
      return { rows, total: fmtRange(min, max), note: 'Paid apps and a premium theme, if you use them, come on top.' };
    }
    const mMin = Math.round((est.low * running.appMaintenance.min) / 1000) * 1000;
    const mMax = Math.round((est.high * running.appMaintenance.max) / 1000) * 1000;
    const rows: [string, string][] = [['Maintenance, 15 to 20% of the build a year', fmtRange(mMin, mMax)]];
    if (t.id === 'mobile') {
      rows.push(['Apple Developer Program', `US$${running.appleUsdYear} a year`]);
      rows.push(['Google Play registration', `US$${running.googlePlayUsdOnce} once`]);
    }
    return { rows, total: '', note: 'Servers, database and services such as email, SMS or AI grow with your users.' };
  })();

  const salesNum = Number(sales.replace(/[^0-9]/g, '')) || 0;
  const shopifyFee = Math.round(salesNum * running.shopifyBasicFee);
  const gatewayFee = Math.round(salesNum * running.razorpayFee);

  const quoteHref = embed ? `${siteUrl}/contact` : '#contact';

  // Pre-filled WhatsApp message that carries the visitor's choices, so the first message already says what they need.
  const sizeText = t.sizes?.[size] ? `, ${t.sizes[size]}` : '';
  const featureText = picked.length ? `, with ${picked.join(', ')}` : '';
  const waHref = `${profile.whatsapp.split('?')[0]}?text=${encodeURIComponent(`Hi Shahnawaz, I used your cost calculator: ${t.label}${sizeText}${featureText}. I'd like a fixed quote.`)}`;

  // My price first, then the typical freelancer estimate for this scope and the agency range.
  const freelancerValue = `${inr(est.low)} to ${inr(est.high)}${est.top && t.freelancer.plus ? '+' : ''}`;
  const compare = [
    { label: 'Me', value: `From ${inr(t.from.inr)}`, low: t.from.inr, mine: true, note: '' },
    { label: 'Typical freelancer, this scope', value: freelancerValue, low: est.low, mine: false, note: t.freelancerNote },
    { label: 'Typical agency', value: fmtRange(t.agency.min, t.agency.max, t.agency.plus), low: t.agency.min, mine: false, note: t.agencyNote },
  ];
  const scaleMax = Math.max(...compare.map((c) => c.low));

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="rounded-2xl border border-line bg-white p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-label="Project details">
        <fieldset>
          <legend className="eyebrow">1. What are you building?</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {projectTypes.map((p) => (
              <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[15px] transition-colors ${p.id === typeId ? 'border-ink bg-paper text-ink' : 'border-line text-ink/80 hover:border-ink/30'}`}>
                <input type="radio" name="type" value={p.id} checked={p.id === typeId} onChange={() => chooseType(p.id)} className="accent-[currentColor]" />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="eyebrow">2. {t.sizeLabel}</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {t.sizes.map((s, i) => (
              <label key={s} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${i === size ? 'border-ink bg-ink text-paper' : 'border-line text-ink/80 hover:border-ink/30'}`}>
                <input type="radio" name="size" value={i} checked={i === size} onChange={() => setSize(i)} className="sr-only" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="eyebrow">3. What does it need?</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {t.features.map((f) => (
              <label key={f} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3 text-[15px] text-ink/85 hover:border-ink/30">
                <input type="checkbox" checked={picked.includes(f)} onChange={() => toggle(f)} className="mt-1" />
                {f}
              </label>
            ))}
          </div>
        </fieldset>

        {t.id === 'shopify' && (
          <div className="mt-8">
            <label htmlFor="sales" className="eyebrow">
              Optional: expected sales a month (₹)
            </label>
            <input
              id="sales"
              inputMode="numeric"
              value={sales}
              onChange={(e) => setSales(e.target.value)}
              placeholder="e.g. 200000"
              className="mt-3 h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] text-ink outline-none focus:border-ink"
            />
          </div>
        )}
      </form>

      <section aria-live="polite" aria-label="Estimate" className="rounded-2xl bg-ink p-6 text-paper md:p-8">
        <p className="eyebrow !text-paper/60">My price for this project</p>
        <p className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">From {inr(t.from.inr)}</p>
        <p className="mt-2 text-[15px] text-paper/75">
          or US${t.from.usd.toLocaleString('en-US')} for clients abroad. A fixed quote after a short call, based on your scope.
        </p>

        <ul className="mt-6 space-y-4 border-t border-paper/15 pt-6 text-[15px]" aria-label="Price comparison">
          {compare.map((c) => (
            <li key={c.label}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className={c.mine ? 'font-semibold' : 'text-paper/70'}>{c.label}</span>
                <span className={c.mine ? 'font-semibold' : 'font-medium'}>{c.value}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-paper/10" aria-hidden="true">
                <div className={`h-2 rounded-full ${c.mine ? 'bg-paper' : 'bg-paper/35'}`} style={{ width: `${Math.max(4, Math.round((c.low / scaleMax) * 100))}%` }} />
              </div>
              {c.note && <p className="mt-1 text-xs leading-relaxed text-paper/50">{c.note}</p>}
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-xl bg-paper/10 p-4 text-sm leading-relaxed text-paper/80">
          <span className="font-semibold text-paper">Why lower, and is the quality OK?</span> I use AI coding tools for the repetitive code, then review and test every line myself with 6+ years of experience, so the work stays tested, fast and ready to scale. No sales team or office to pay for.
        </p>

        <dl className="mt-6 space-y-4 border-t border-paper/15 pt-6 text-[15px]">
          <div>
            <dt className="text-paper/60">Timeline</dt>
            <dd className="mt-1">{t.timeline}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-paper/15 pt-6">
          <p className="text-paper/60 text-[15px]">Running costs after launch</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {yearly.rows.map(([l, v]) => (
              <li key={l} className="flex justify-between gap-4">
                <span className="text-paper/80">{l}</span>
                <span className="shrink-0 font-medium">{v}</span>
              </li>
            ))}
            {yearly.total && (
              <li className="flex justify-between gap-4 border-t border-paper/15 pt-2">
                <span className="text-paper/80">Total a year</span>
                <span className="shrink-0 font-semibold">{yearly.total}</span>
              </li>
            )}
          </ul>
          {t.id === 'shopify' && salesNum > 0 && (
            <p className="mt-3 text-sm leading-relaxed text-paper/70">
              On {inr(salesNum)} a month of online payments: Shopify&apos;s 2% fee on Basic is about {inr(shopifyFee)} and Razorpay&apos;s standard 2% is about {inr(gatewayFee)} plus GST, each month. Cash-on-delivery orders do not pay Shopify&apos;s fee.
            </p>
          )}
          {yearly.note && <p className="mt-3 text-sm leading-relaxed text-paper/60">{yearly.note}</p>}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={quoteHref}
            target={embed ? '_blank' : undefined}
            rel={embed ? 'noopener' : undefined}
            onClick={() => trackEvent('calculator_quote_click', { calculator: 'website_cost', type: t.id, embed })}
            className="btn bg-paper text-ink hover:bg-white"
          >
            Get a fixed quote
          </a>
          <TrackedLink
            method="whatsapp"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('calculator_whatsapp_click', { calculator: 'website_cost', type: t.id, embed })}
            className="btn btn-outline-light"
          >
            Send this estimate on WhatsApp
          </TrackedLink>
          {!embed && (
            <a href={t.guide.href} className="btn btn-outline-light">
              Read: {t.guide.label}
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
