import Link from 'next/link';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I would like to book a consultation with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-10 md:px-6 md:pt-8 md:pb-14">
      <div className="grid grid-cols-12 gap-4 md:gap-5">
        {/* Tile 1: Main Pitch */}
        <div className="bento-shadow col-span-12 flex flex-col justify-between rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7 sm:p-10 lg:col-span-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-live-bg px-3.5 py-1.5 text-xs font-semibold text-live-ink">
              <span className="h-2 w-2 rounded-full bg-live" aria-hidden="true" />
              {siteConfig.hero.livePill}
            </div>

            <h1 className="mt-5 font-display text-[32px] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[52px]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.55] text-muted sm:text-base">
              {siteConfig.hero.subtext}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book on WhatsApp
            </a>
            <Link
              href="/#services"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-canvas px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Tile 2: Hero Visual (Row-span 2 on desktop) */}
        <div className="bento-shadow relative col-span-12 min-h-[300px] overflow-hidden rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile lg:col-span-5 lg:row-span-2 lg:min-h-[420px]">
          <OptimizedImage
            src={siteConfig.hero.image}
            alt={`${siteConfig.name} modern dental suite in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
            fill
            isLcp
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/85 px-4 py-3 backdrop-blur-md">
            <p className="text-xs font-semibold text-ink">
              {siteConfig.hero.imageCaption}
            </p>
          </div>
        </div>

        {/* Tile 3: Live Trust Metric (Dark Anchor Tile) */}
        <div className="bento-tile-hover col-span-12 flex flex-col justify-between rounded-[28px] bg-tile-dark p-6 text-white sm:col-span-6 lg:col-span-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {siteConfig.socials.ratingValue} ★
            </span>
            <div className="flex -space-x-2" aria-hidden="true">
              {['RS', 'MK', 'AA'].map((init) => (
                <span
                  key={init}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-tile-dark bg-accent text-[11px] font-bold text-white"
                >
                  {init}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-slate-300">
            {siteConfig.socials.reviewCount}+ Verified Google Reviews in Jaipur
          </p>
        </div>

        {/* Tile 4: Quick Action / Location (Indigo Accent Tile) */}
        <a
          href={siteConfig.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bento-tile-hover col-span-12 flex flex-col justify-between rounded-[28px] bg-accent p-6 text-white transition-colors hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:col-span-6 lg:col-span-3"
        >
          <div className="flex items-center justify-between">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold">
              {siteConfig.hero.openHoursShort}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium text-indigo-100">
              {siteConfig.hero.openStatus} • {siteConfig.address.locality}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 font-display text-base font-bold">
              Get Directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
