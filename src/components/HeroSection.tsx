import { CONTACT_INFO, HERO_MEDIA } from '../data/fleetAndRoutes';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenQuote: () => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3 md:gap-4">
              {/* Unboxed regional, heritage & scope kicker metadata */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm font-bold text-light-secondary">
                <span className="inline-flex items-center gap-1 text-light-primary">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    location_on
                  </span>
                  <span>Delhi NCR Local Only</span>
                </span>
                <span aria-hidden="true" className="text-light-outline">
                  ·
                </span>
                <span className="text-light-primary">
                  Operating Since {CONTACT_INFO.establishedYear}
                </span>
                <span aria-hidden="true" className="text-light-outline">
                  ·
                </span>
                <span>Truck Only or With Labour</span>
              </div>

              <h1 className="font-headline text-[32px] leading-[38px] md:text-[44px] md:leading-[52px] lg:text-[48px] lg:leading-[56px] tracking-[-0.25px] text-light-on-surface text-balance">
                Local Shifting Trucks &amp; Labour Across Delhi NCR
              </h1>

              <p className="font-body text-base md:text-lg text-light-on-surface-variant max-w-xl leading-relaxed">
                Tata Ace &amp; Bolero Pickup trucks for local Delhi NCR household shifting since{' '}
                {CONTACT_INFO.establishedYear}. Book truck-only or add loading &amp; unloading
                labour—fair flat quotes in Rupees.
              </p>
            </div>

            {/* Mobile Hero Image */}
            <div className="lg:hidden rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <ResilientImage
                primarySrc={HERO_MEDIA.primaryImageUrl}
                fallbackSrc={HERO_MEDIA.fallbackImageUrl}
                alt={HERO_MEDIA.alt}
                fallbackLabel="Delhi NCR Tata Ace Truck"
                className="w-full h-48 sm:h-60 object-cover"
              />
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                <a
                  href={CONTACT_INFO.phone1Href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded bg-light-primary text-light-on-primary font-bold text-sm md:text-base hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    call
                  </span>
                  <span className="tabular-nums">{CONTACT_INFO.phone1Short}</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded bg-whatsapp text-on-whatsapp font-bold text-sm md:text-base hover:bg-whatsapp-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp Quote</span>
                </button>
              </div>

              <p className="text-xs text-light-on-surface-variant">
                Trusted since {CONTACT_INFO.establishedYear} · Local Delhi NCR only ·{' '}
                {CONTACT_INFO.hours}
              </p>
            </div>
          </div>

          {/* Desktop Hero Image matching stretch height */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="h-full rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <ResilientImage
                primarySrc={HERO_MEDIA.primaryImageUrl}
                fallbackSrc={HERO_MEDIA.fallbackImageUrl}
                alt={HERO_MEDIA.alt}
                fallbackLabel="Delhi NCR Tata Ace Truck"
                className="w-full h-full min-h-[300px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
