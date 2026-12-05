import Link from 'next/link';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/#space', label: 'Studio' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faqs', label: 'FAQs' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="bento-shadow relative mx-auto flex h-16 max-w-4xl items-center justify-between rounded-full border border-[rgba(29,29,31,0.06)] bg-white/85 px-4 sm:px-6 backdrop-blur-xl">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 font-display text-lg font-extrabold tracking-tight text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span>{siteConfig.shortName}</span>
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full px-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#book"
            className="hidden min-h-[44px] items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:inline-flex"
          >
            Book Visit
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
