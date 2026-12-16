import Link from 'next/link';
import { profile } from '@/content/site';

const links = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur supports-[backdrop-filter]:bg-paper/70">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-ink">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn-dark h-9 shrink-0 px-4 text-sm" data-magnetic>
          Start a project
        </Link>
      </div>
      <nav aria-label="Main (mobile)" className="wrap flex gap-5 overflow-x-auto pb-3 text-sm md:hidden">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="shrink-0 text-muted transition-colors hover:text-ink">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
