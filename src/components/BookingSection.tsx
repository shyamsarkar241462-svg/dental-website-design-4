import { Clock, MapPin, Phone } from 'lucide-react';
import { BentoBookingForm } from '@/components/BentoBookingForm';
import { MapFacade } from '@/components/MapFacade';
import { siteConfig } from '@/config/site';

export function BookingSection() {
  return (
    <section id="book" className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
      <div className="grid grid-cols-12 gap-4 md:gap-5 items-start">
        <div className="col-span-12 lg:col-span-7">
          <BentoBookingForm />
        </div>

        <div className="col-span-12 flex flex-col gap-4 md:gap-5 lg:col-span-5">
          <MapFacade />

          <div className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  Clinic Address
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                  {siteConfig.address.city} {siteConfig.address.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[rgba(29,29,31,0.06)] pt-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  Studio Hours
                </h3>
                <ul className="mt-0.5 space-y-1 text-sm text-muted">
                  {siteConfig.openingHours.map((slot) => (
                    <li key={slot.label}>{slot.label}</li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-canvas px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              Call Clinic: {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
