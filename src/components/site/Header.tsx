import { profile } from '@/content/site';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur supports-[backdrop-filter]:bg-paper/70">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-ink">
          {profile.name}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-dark h-9 px-4 text-sm">
          Start a project
        </a>
      </div>
    </header>
  );
}
