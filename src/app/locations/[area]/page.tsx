import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { BentoBookingForm } from '@/components/BentoBookingForm';
import { BreadcrumbSchema, FAQSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

interface LocationPageProps {
  params: Promise<{ area: string }>;
}

export function generateStaticParams() {
  return siteConfig.localities.map((locality) => ({
    area: locality.slug,
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { area } = await params;
  const locality = siteConfig.localities.find((item) => item.slug === area);

  if (!locality) {
    return constructMetadata({ title: 'Location Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `Best ${siteConfig.nicheLabel} in ${locality.name}, ${locality.city}`,
    description: `${siteConfig.name} (${siteConfig.doctor.name}) serves ${locality.name} (${locality.postalCode}). ${locality.description}`,
    canonicalPath: `/locations/${locality.slug}`,
  });
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { area } = await params;
  const locality = siteConfig.localities.find((item) => item.slug === area);

  if (!locality) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: `${locality.name}, ${locality.city}`, item: `/locations/${locality.slug}` },
        ]}
      />
      <FAQSchema faqs={locality.faqs} />

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{locality.name}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7 sm:p-9">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
                Trusted {siteConfig.nicheLabel} in {locality.name}, {locality.city}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {locality.description}
              </p>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Nearby Landmarks ({locality.postalCode})
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {locality.landmarks.map((landmark) => (
                    <li
                      key={landmark}
                      className="rounded-full bg-canvas px-3.5 py-1 text-xs font-semibold text-ink"
                    >
                      {landmark}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                {locality.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-live"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Treatments for {locality.name} Patients
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {siteConfig.services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="bento-shadow bento-tile-hover rounded-[24px] border border-[rgba(29,29,31,0.06)] bg-tile p-5"
                  >
                    <h3 className="font-display font-semibold text-ink">{service.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-accent">
                      {service.priceRange}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BentoBookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
