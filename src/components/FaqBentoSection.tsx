'use client';

import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function FaqBentoSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I have a quick question before booking.`,
  )}`;

  return (
    <section id="faqs" className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
      <div className="grid grid-cols-12 gap-4 md:gap-5 items-start">
        {/* Left: Dark Help Tile */}
        <div className="col-span-12 rounded-[28px] bg-tile-dark p-7 text-white lg:col-span-4">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Quick Answers
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Clear, upfront answers about cost, wait time, and painless protocols.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Right: Modular White Accordion Tiles */}
        <div className="col-span-12 space-y-3 lg:col-span-8">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `bento-faq-panel-${idx}`;
            const buttonId = `bento-faq-btn-${idx}`;

            return (
              <div
                key={faq.question}
                className="bento-shadow overflow-hidden rounded-[24px] border border-[rgba(29,29,31,0.06)] bg-tile"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      setOpenIndex(isOpen ? null : idx);
                    }}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-semibold text-ink hover:bg-canvas/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-[15px] leading-[1.55] text-muted"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
