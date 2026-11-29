import { useState } from 'react';
import { CONTACT_INFO } from '../data/fleetAndRoutes';

export function ContactFooter() {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedPhone(label);
      window.setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <footer id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 md:pb-12 w-full">
      <div className="bg-light-primary text-light-on-primary rounded-xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2.5">
          <h2 className="font-title text-xl font-bold">Direct Contact</h2>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={CONTACT_INFO.phone1Href}
              className="font-mono text-base tabular-nums hover:underline underline-offset-4"
            >
              Phone 1: {CONTACT_INFO.phone1Display}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(CONTACT_INFO.phone1Short, 'p1')}
              className="text-xs font-bold px-2.5 py-1 rounded bg-light-primary-container text-light-on-primary-container hover:opacity-90 transition-opacity cursor-pointer"
            >
              {copiedPhone === 'p1' ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={CONTACT_INFO.phone2Href}
              className="font-mono text-base tabular-nums hover:underline underline-offset-4"
            >
              Phone 2: {CONTACT_INFO.phone2Display}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(CONTACT_INFO.phone2Short, 'p2')}
              className="text-xs font-bold px-2.5 py-1 rounded bg-light-primary-container text-light-on-primary-container hover:opacity-90 transition-opacity cursor-pointer"
            >
              {copiedPhone === 'p2' ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="font-mono text-sm break-all text-light-on-primary-container hover:underline underline-offset-4 pt-0.5"
          >
            {CONTACT_INFO.email}
          </a>
        </div>

        <div className="flex flex-col md:items-end gap-2 text-sm text-light-on-primary-container border-t md:border-t-0 pt-4 md:pt-0 border-light-primary-container">
          <p className="font-title font-bold text-light-on-primary">{CONTACT_INFO.brandName}</p>
          <p>
            Operating Since {CONTACT_INFO.establishedYear} · {CONTACT_INFO.serviceTag}
          </p>
          <p className="text-xs">
            Local Shifting Only · Truck &amp; Optional Labour · {CONTACT_INFO.hours}
          </p>
        </div>
      </div>
    </footer>
  );
}
