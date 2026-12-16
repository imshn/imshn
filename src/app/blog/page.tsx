import Link from 'next/link';
import Header from '@/components/site/Header';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import JsonLd from '@/components/site/JsonLd';
import { Contact } from '@/components/site/About';
import { posts } from '@/content/posts';
import { breadcrumbNode, graph, ids, pageMetadata, personNode, siteUrl } from '@/lib/seo';

const path = '/blog';
const title = 'Blog: Guides on MVP Costs, Shopify and React Native | Mohammed Shahnawaz';
const description =
  'Straight answers for founders and businesses planning a product: what an MVP is and costs, Shopify pricing in India, Shopify vs WooCommerce and React Native vs Flutter.';

export const metadata = pageMetadata({ title, description, path });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path },
];

const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function BlogIndex() {
  const data = graph(
    {
      '@type': 'Blog',
      '@id': `${siteUrl}${path}#blog`,
      url: `${siteUrl}${path}`,
      name: 'Mohammed Shahnawaz: guides for founders and businesses',
      description,
      isPartOf: { '@id': ids.website },
      author: { '@id': ids.person },
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${siteUrl}/blog/${p.slug}`,
        datePublished: p.published,
        dateModified: p.updated,
        author: { '@id': ids.person },
      })),
    },
    personNode,
    breadcrumbNode(crumbs),
  );

  return (
    <>
      <Header />
      <main>
        <section data-hero className="wrap pb-16 pt-14 md:pb-20 md:pt-20">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ink md:text-6xl">
            Straight answers for people planning a product.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            Short guides from my own work as a full-stack developer: what drives the cost of a build, how long it takes
            and which platform fits.
          </p>
        </section>
        <section className="border-t border-line bg-white">
          <ul data-stagger className="wrap divide-y divide-line py-8 md:py-12">
            {posts.map((p) => (
              <li key={p.slug} className="py-8">
                <p className="eyebrow">
                  <time dateTime={p.published}>{formatDate(p.published)}</time>
                </p>
                <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                  <Link href={`/blog/${p.slug}`} className="hover:underline hover:underline-offset-4">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <Contact />
      </main>
      <JsonLd data={data} />
    </>
  );
}
