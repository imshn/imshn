import Link from 'next/link';
import { posts } from '@/content/posts';

/** Home page block linking the newest guides, so search engines and visitors reach the blog from the front page. */
export default function LatestGuides() {
  const latest = posts.slice(0, 3);
  return (
    <section id="guides" className="border-t border-line">
      <div className="wrap py-24 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p data-reveal className="eyebrow">Guides</p>
            <h2 data-reveal className="section-title mt-4 max-w-3xl">Straight answers before you start a build.</h2>
          </div>
          <Link href="/blog" className="link-arrow text-sm font-medium">
            All guides
          </Link>
        </div>
        <ul data-stagger className="mt-12 grid gap-8 md:grid-cols-3">
          {latest.map((p) => (
            <li key={p.slug} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                <Link href={`/blog/${p.slug}`} className="hover:underline hover:underline-offset-4">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
