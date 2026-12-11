import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[70vh] flex-col items-start justify-center">
      <p className="eyebrow">404</p>
      <h1 className="section-title mt-4">This page doesn&apos;t exist.</h1>
      <Link href="/" className="btn btn-dark mt-8">
        Back to the home page
      </Link>
    </main>
  );
}
