import { FLEET_TRUCKS, type TruckId } from '../data/fleetAndRoutes';
import { ResilientImage } from './ResilientImage';

interface FleetSectionProps {
  onSelectTruckForQuote: (truckId: TruckId) => void;
}

export function FleetSection({ onSelectTruckForQuote }: FleetSectionProps) {
  return (
    <section id="fleet" className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] text-light-on-surface">
          Our Truck Fleet
        </h2>
        <p className="font-body text-sm md:text-base text-light-on-surface-variant">
          Local Delhi NCR shifts only. Tap to call directly or prepare a WhatsApp booking for
          Tata Ace or Bolero Pickup.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {FLEET_TRUCKS.map((truck) => {
          const directWhatsappHref = `https://wa.me/${truck.whatsappDigits}?text=${encodeURIComponent(
            truck.whatsappQuickText
          )}`;

          return (
            <article
              key={truck.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <ResilientImage
                    primarySrc={truck.primaryImageUrl}
                    fallbackSrc={truck.fallbackImageUrl}
                    alt={truck.imageAlt}
                    fallbackLabel={truck.name}
                    className="w-full h-44 sm:h-56 object-cover"
                  />
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-title text-xl font-bold text-light-on-surface">
                        {truck.name}
                      </h3>
                      <p className="font-body text-sm font-bold text-light-secondary">
                        {truck.subtitle}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block font-mono text-sm font-bold text-light-primary tabular-nums">
                        {truck.capacityLabel}
                      </span>
                      <span className="block text-xs text-light-on-surface-variant">
                        max payload
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {truck.description}
                  </p>

                  <div className="pt-2 border-t border-light-surface-container flex items-center justify-between text-xs text-light-on-surface-variant tabular-nums">
                    <span>
                      Local trips from Rs. {truck.baseLocalFareInr.toLocaleString('en-IN')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Deck: {truck.deckDimensions}</span>
                    <span aria-hidden="true">·</span>
                    <span>Flat local rate</span>
                  </div>
                </div>
              </div>

              <footer className="px-4 sm:px-5 py-3 bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={truck.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-light-primary-container transition-colors whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      call
                    </span>
                    <span>Call</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectTruckForQuote(truck.id)}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded bg-whatsapp text-on-whatsapp text-sm font-bold hover:bg-whatsapp-hover transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      chat
                    </span>
                    <span>WhatsApp Quote</span>
                  </button>
                </div>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs font-bold text-light-primary hover:underline py-1"
                >
                  Or quick-chat on WhatsApp ({truck.phoneDisplay})
                </a>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
