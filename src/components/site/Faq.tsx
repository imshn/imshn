import { faqs } from '@/content/site';

export default function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-white">
      <div className="wrap grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <div data-reveal className="md:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title mt-4">Questions clients usually ask.</h2>
        </div>
        <div data-stagger className="divide-y divide-line border-y border-line md:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium tracking-tight text-ink">
                <h3>{f.q}</h3>
                <span
                  className="mt-1 font-mono text-sm text-muted transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
