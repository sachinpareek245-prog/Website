import { CONTACT_INFO } from '../data/fleetAndRoutes';

interface HeaderProps {
  onOpenQuote: () => void;
}

export function Header({ onOpenQuote }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-light-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              local_shipping
            </span>
          </span>
          <span className="font-title text-base md:text-lg font-bold tracking-tight text-light-primary whitespace-nowrap shrink-0">
            {CONTACT_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: 4 single-line nav links on desktop */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-bold text-light-on-surface-variant"
        >
          <a
            href="#fleet"
            className="hover:text-light-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Our Fleet
          </a>
          <a
            href="#pricing"
            className="hover:text-light-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Pricing
          </a>
          <a
            href="#areas"
            className="hover:text-light-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            NCR Areas
          </a>
          <a
            href="#contact"
            className="hover:text-light-primary hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <a
            href={CONTACT_INFO.phone1Href}
            className="md:hidden inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded bg-light-primary text-light-on-primary text-xs font-bold whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              call
            </span>
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded bg-light-primary text-light-on-primary text-sm font-bold whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>Get WhatsApp Quote</span>
          </button>
        </div>
      </div>
    </header>
  );
}
