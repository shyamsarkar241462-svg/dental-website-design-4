'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#services', label: 'Services' },
  { href: '/#space', label: 'Studio' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faqs', label: 'FAQs' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-controls="bento-mobile-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-canvas text-ink hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="bento-mobile-menu"
          className="absolute top-20 right-4 left-4 z-50 rounded-[24px] border border-[rgba(29,29,31,0.08)] bg-tile p-5 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold text-ink hover:bg-canvas"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#book"
              onClick={() => {
                setOpen(false);
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Book Visit
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
