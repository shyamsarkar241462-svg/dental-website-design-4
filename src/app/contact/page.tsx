import type { Metadata } from 'next';
import { BentoBookingForm } from '@/components/BentoBookingForm';
import { MapFacade } from '@/components/MapFacade';
import { BookingEmbed } from '@/components/agency/BookingEmbed';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Contact & Appointments',
  description: `Book an appointment with ${siteConfig.doctor.name} at ${siteConfig.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}. Call ${siteConfig.phone}.`,
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'Contact', item: '/contact' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
          VISIT {siteConfig.shortName.toUpperCase()}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
          Contact {siteConfig.name}
        </h1>
        <p className="mt-2 text-base text-muted">
          Book via WhatsApp in 30 seconds or schedule directly with {siteConfig.doctor.name}.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7">
              <h2 className="font-display text-2xl font-bold text-ink">Clinic Details</h2>
              <dl className="mt-4 space-y-3 text-sm text-muted">
                <div>
                  <dt className="font-semibold text-ink">Address</dt>
                  <dd>
                    {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                    {siteConfig.address.city}, {siteConfig.address.state}{' '}
                    {siteConfig.address.postalCode}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Phone</dt>
                  <dd>
                    <a href={`tel:${siteConfig.phone}`} className="font-semibold text-accent underline">
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Email</dt>
                  <dd>
                    <a href={`mailto:${siteConfig.email}`} className="underline">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Timings</dt>
                  <dd className="space-y-1">
                    {siteConfig.openingHours.map((slot) => (
                      <p key={slot.label}>{slot.label}</p>
                    ))}
                  </dd>
                </div>
              </dl>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-semibold text-accent underline"
              >
                Open {siteConfig.name} in Google Maps →
              </a>
            </div>

            <BentoBookingForm />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <MapFacade />
            <BookingEmbed url={siteConfig.bookingUrl} />
          </div>
        </div>
      </section>
    </>
  );
}
