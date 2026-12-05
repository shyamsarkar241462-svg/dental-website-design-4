'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Smile,
  Sparkles,
} from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { type BentoTabKey, siteConfig } from '@/config/site';

const iconMap = {
  ShieldCheck,
  Sparkles,
  Smile,
};

export function BentoMatrixSection() {
  const [activeTab, setActiveTab] = useState<BentoTabKey>('Implants & RCT');
  const activeContent =
    siteConfig.bentoMatrixTabs.find((t) => t.tab === activeTab) ??
    siteConfig.bentoMatrixTabs[0];

  if (!activeContent) {
    return null;
  }

  const flagshipWaUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to know the cost & slot availability for ${activeContent.flagship.title}.`,
  )}`;

  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Everything you need, clearly structured
          </h2>
        </div>

        {/* Apple-style Segmented Control */}
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-[rgba(29,29,31,0.06)] bg-white p-1.5"
          role="tablist"
          aria-label="Treatment categories"
        >
          {siteConfig.bentoMatrixTabs.map((item) => {
            const isActive = item.tab === activeTab;
            return (
              <button
                key={item.tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(item.tab);
                }}
                className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm ${
                  isActive
                    ? 'bg-brand text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {item.tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* 12-Col Asymmetric Bento */}
      <div className="grid grid-cols-12 gap-4 md:gap-5">
        {/* Large Feature Tile */}
        <div className="bento-shadow col-span-12 grid grid-cols-1 gap-6 rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7 sm:p-9 md:col-span-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">
              {activeContent.flagship.badge}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
              {activeContent.flagship.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {activeContent.flagship.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-live"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={flagshipWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask Cost ({activeContent.flagship.price})
              </a>
              <Link
                href={`/services/${activeContent.flagship.slug}`}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-canvas px-4 py-2.5 text-sm font-semibold text-ink hover:bg-slate-200"
              >
                Protocol Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-canvas md:col-span-5">
            <OptimizedImage
              src={activeContent.flagship.image}
              alt={activeContent.flagship.title}
              fill
              sizes="(max-width: 768px) 100vw, 28vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Vertical Highlight Tile (#1D1D1F) */}
        <div className="bento-tile-hover col-span-12 flex flex-col justify-between rounded-[28px] bg-tile-dark p-7 text-white md:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                {activeContent.highlight.badge}
              </span>
              <Sparkles className="h-5 w-5 text-indigo-400" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-white">
              {activeContent.highlight.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {activeContent.highlight.summary}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
            <span className="text-sm font-bold text-white">
              {activeContent.highlight.price}
            </span>
            <Link
              href={`/services/${activeContent.highlight.slug}`}
              aria-label={`View details for ${activeContent.highlight.title}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-accent text-white hover:bg-accent-hover"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Row: 3 Equal Tiles */}
        {siteConfig.bentoBottomTiles.map((tile) => {
          const IconComponent = iconMap[tile.icon];
          return (
            <div
              key={tile.title}
              className="bento-shadow bento-tile-hover col-span-12 flex flex-col justify-between rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-6 md:col-span-4"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-accent">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                  {tile.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">
                  {tile.benefit}
                </p>
              </div>
              <div className="mt-5 flex justify-end">
                <Link
                  href={`/services/${tile.slug}`}
                  aria-label={`Explore ${tile.title}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-canvas text-ink transition-colors hover:bg-brand hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
