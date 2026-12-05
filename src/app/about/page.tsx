import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20">
        <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-8 sm:p-12">
          <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
            ABOUT {siteConfig.shortName.toUpperCase()}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
            {siteConfig.name} — Led by {siteConfig.doctor.name}
          </h1>
          <p className="mt-4 max-w-[58ch] text-base leading-[1.6] text-muted sm:text-lg">
            {siteConfig.doctor.bio}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-tile-dark p-6 text-white">
              <p className="font-display text-3xl font-extrabold">
                {siteConfig.socials.ratingValue} ★
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {siteConfig.socials.reviewCount}+ Verified Reviews
              </p>
            </div>
            <div className="rounded-2xl bg-canvas p-6">
              <p className="font-display text-3xl font-extrabold text-ink">
                {siteConfig.services.length} Specialties
              </p>
              <p className="mt-1 text-xs text-muted">
                Implants, Aligners &amp; Veneers
              </p>
            </div>
            <div className="rounded-2xl bg-accent p-6 text-white">
              <p className="font-display text-3xl font-extrabold">
                {siteConfig.address.locality}
              </p>
              <p className="mt-1 text-xs text-indigo-100">{siteConfig.address.city}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Book a Visit
            </Link>
            <Link
              href="/#services"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-canvas px-6 py-3 text-sm font-semibold text-ink hover:bg-slate-200"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
