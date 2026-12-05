import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="mt-8 rounded-t-[32px] border-t border-[rgba(29,29,31,0.06)] bg-tile px-4 pt-14 pb-28 md:px-6 md:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 pb-10 border-b border-[rgba(29,29,31,0.08)] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <span>{siteConfig.name}</span>
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-ink">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
              Localities Served
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {siteConfig.localities.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/locations/${loc.slug}`} className="hover:text-ink">
                    Dentist in {loc.name}, {loc.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
              Quick Links &amp; Socials
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/about" className="hover:text-ink">
                  About {siteConfig.doctor.name}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink">
                  Contact &amp; Timings
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink"
                >
                  Google Maps Directions
                </a>
              </li>
              {siteConfig.socials.instagram && (
                <li>
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink"
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row">
          <p>
            © {siteConfig.name} • {siteConfig.address.locality}, {siteConfig.address.city}
          </p>
          <p>{siteConfig.doctor.name} • {siteConfig.doctor.registrationNumber}</p>
        </div>
      </div>
    </footer>
  );
}
