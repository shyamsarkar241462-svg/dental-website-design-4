'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const servicePills = [
  'Dental Implants',
  'Clear Aligners',
  'Porcelain Veneers',
  'Painless Root Canal',
  'Laser Whitening',
  'Kids Checkup',
];

export function BentoBookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(
    servicePills[0] ?? 'Dental Implants',
  );

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hi ${siteConfig.name}, I'd like to confirm a slot with ${siteConfig.doctor.name}.\n• Name: ${name.trim() || 'Patient'}\n• Phone: ${phone.trim() || 'Not provided'}\n• Service: ${selectedService}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bento-shadow rounded-[28px] border border-[rgba(29,29,31,0.06)] bg-tile p-7 sm:p-9"
    >
      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">
        30-SECOND BOOKING
      </span>
      <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
        Confirm your visit slot
      </h2>

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="bento-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Your Name
          </label>
          <input
            id="bento-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="e.g. Aarav Sharma"
            className="min-h-[48px] w-full rounded-2xl border border-[rgba(29,29,31,0.12)] bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="bento-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            WhatsApp / Phone Number
          </label>
          <input
            id="bento-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            placeholder="e.g. 98290XXXXX"
            className="min-h-[48px] w-full rounded-2xl border border-[rgba(29,29,31,0.12)] bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Select Service
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select dental service">
            {servicePills.map((pill) => {
              const isSelected = selectedService === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedService(pill);
                  }}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm ${
                    isSelected
                      ? 'bg-brand text-white'
                      : 'bg-canvas text-ink hover:bg-slate-200'
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Confirm Slot on WhatsApp
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
