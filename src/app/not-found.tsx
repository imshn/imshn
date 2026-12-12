import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found | Mohammed Shahnawaz',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[70vh] flex-col items-start justify-center">
      <p className="eyebrow">404</p>
      <h1 className="section-title mt-4">This page doesn&apos;t exist.</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-dark">
          Back to the home page
        </Link>
        <Link href="/services" className="btn btn-light">
          See services
        </Link>
        <Link href="/work" className="btn btn-light">
          See work
        </Link>
      </div>
    </main>
  );
}
