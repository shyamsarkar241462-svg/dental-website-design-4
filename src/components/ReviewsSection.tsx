import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ReviewsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Verified patient feedback
          </h2>
        </div>
        <p className="text-sm font-medium text-muted">
          {siteConfig.socials.ratingValue} ★ across {siteConfig.socials.reviewCount}+ Google Reviews
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {siteConfig.reviews.map((review) => (
          <article
            key={review.id}
            className="bento-shadow bento-tile-hover flex flex-col justify-between rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-canvas font-display text-xs font-bold text-ink">
                    {review.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{review.name}</p>
                    <p className="text-xs text-muted">{review.date}</p>
                  </div>
                </div>
                <CheckCircle2
                  className="h-4 w-4 text-accent shrink-0"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                &ldquo;{review.highlight}&rdquo;
              </h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-muted">
                {review.text}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[rgba(29,29,31,0.06)]">
              <span className="inline-block rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink">
                {review.treatment}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
