'use client';

import { useState } from 'react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function SpaceGallerySection() {
  const [activeId, setActiveId] = useState(siteConfig.spaceTabs[0]?.id ?? 'studio');
  const activeTab =
    siteConfig.spaceTabs.find((tab) => tab.id === activeId) ?? siteConfig.spaceTabs[0];

  if (!activeTab) {
    return null;
  }

  return (
    <section id="space" className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-4 sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-4 px-2 pt-2 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[34px]">
              Inside our Raja Park studio
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Clinic space and clinical results gallery"
          >
            {siteConfig.spaceTabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveId(tab.id);
                  }}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm ${
                    isActive
                      ? 'bg-brand text-white'
                      : 'bg-canvas text-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-canvas">
          <OptimizedImage
            key={activeTab.id}
            src={activeTab.image}
            alt={activeTab.caption}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/85 px-4 py-3 backdrop-blur-md sm:right-auto">
            <p className="text-xs font-semibold text-ink sm:text-sm">
              {activeTab.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
