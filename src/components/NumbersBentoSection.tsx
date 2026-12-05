import { Clock, ShieldCheck, TrendingUp } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function NumbersBentoSection() {
  return (
    <section
      aria-label="Clinic metrics by the numbers"
      className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
        {siteConfig.bentoMetrics.map((metric) => (
          <div
            key={metric.label}
            className="bento-shadow flex flex-col justify-between rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-3xl font-extrabold tracking-tight text-ink">
                {metric.value}
              </p>
              {metric.kind === 'clock' && (
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-accent">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
              {metric.kind === 'trend' && (
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-live-bg text-live-ink">
                  <TrendingUp className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
              {metric.kind === 'shield' && (
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-accent">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
            </div>

            {metric.kind === 'progress' && (
              <div
                className="mt-3 h-2 w-full overflow-hidden rounded-full bg-canvas"
                role="progressbar"
                aria-valuenow={98}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="98 percent on-time appointments"
              >
                <div className="h-full w-[98%] rounded-full bg-accent" />
              </div>
            )}

            <div className="mt-4">
              <p className="font-display text-sm font-semibold text-ink">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-muted">{metric.sublabel}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
