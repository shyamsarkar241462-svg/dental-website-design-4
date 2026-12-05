import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to book a visit.`,
  )}`;

  return (
    <div className="fixed right-4 bottom-4 left-4 z-40 flex items-center gap-2 rounded-full bg-tile-dark/95 p-2 shadow-lg backdrop-blur-md md:hidden">
      <a
        href={`tel:${siteConfig.phone}`}
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-white/10 text-sm font-semibold text-white"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-[1.4] items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-white hover:bg-accent-hover"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp Book
      </a>
    </div>
  );
}
