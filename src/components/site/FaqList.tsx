export default function FaqList({ faqs, title = 'Questions clients usually ask.' }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section id="faq" className="border-t border-line bg-white">
      <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div data-reveal className="md:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title mt-4">{title}</h2>
        </div>
        <div data-stagger className="divide-y divide-line border-y border-line md:col-span-8">
          {faqs.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="text-lg font-medium tracking-tight text-ink">{f.q}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
