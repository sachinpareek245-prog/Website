import { CONTACT_INFO } from '../data/fleetAndRoutes';

interface MobileStickyBarProps {
  onOpenQuote: () => void;
}

export function MobileStickyBar({ onOpenQuote }: MobileStickyBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant px-4 py-2 grid grid-cols-2 gap-2.5">
      <a
        href={CONTACT_INFO.phone1Href}
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded bg-light-primary text-light-on-primary text-sm font-bold whitespace-nowrap"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          call
        </span>
        <span>Call Now</span>
      </a>

      <button
        type="button"
        onClick={onOpenQuote}
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded bg-whatsapp text-on-whatsapp text-sm font-bold whitespace-nowrap cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          chat
        </span>
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
