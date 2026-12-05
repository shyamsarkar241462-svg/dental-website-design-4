import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { BentoBookingForm } from '@/components/BentoBookingForm';
import { BreadcrumbSchema, FAQSchema, ServiceSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    return constructMetadata({ title: 'Service Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `${service.title} in ${siteConfig.address.city}`,
    description: service.shortDescription,
    canonicalPath: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: service.title, item: `/services/${service.slug}` },
        ]}
      />
      <FAQSchema faqs={service.faqs} />
      <ServiceSchema service={service} />

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{service.title}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7 sm:p-9">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
                {service.title} in {siteConfig.address.city}
              </h1>

              <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
                <span className="rounded-full bg-indigo-50 px-4 py-1.5 text-accent">
                  Cost: {service.priceRange}
                </span>
                <span className="rounded-full bg-live-bg px-4 py-1.5 text-live-ink">
                  Duration: {service.duration}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-muted">
                {service.fullDescription}
              </p>
            </div>

            <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7">
              <h2 className="font-display text-2xl font-bold text-ink">
                Clinical Procedure Steps
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {service.procedureSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-live"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.faqs.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {service.title} FAQs
                </h2>
                <dl className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="bento-shadow rounded-[24px] border border-[rgba(29,29,31,0.06)] bg-tile p-5"
                    >
                      <dt className="font-display font-semibold text-ink">
                        {faq.question}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <BentoBookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
