import { useEffect, useState } from 'react';
import {
  CONTACT_INFO,
  FLEET_TRUCKS,
  LABOUR_OPTIONS,
  LOAD_TIERS,
  NCR_AREAS,
  calculateLocalLoadEstimate,
  type LabourOptionId,
  type LoadTierId,
  type NcrAreaId,
  type TruckId,
} from '../data/fleetAndRoutes';

export interface QuoteDraft {
  truckId: TruckId;
  pickupArea: NcrAreaId;
  dropArea: NcrAreaId;
  loadTierId: LoadTierId;
  labourOptionId: LabourOptionId;
}

interface WhatsAppQuoteModalProps {
  isOpen: boolean;
  initialDraft: QuoteDraft;
  onClose: () => void;
}

export function WhatsAppQuoteModal({
  isOpen,
  initialDraft,
  onClose,
}: WhatsAppQuoteModalProps) {
  const [truckId, setTruckId] = useState<TruckId>(initialDraft.truckId);
  const [pickupArea, setPickupArea] = useState<NcrAreaId>(initialDraft.pickupArea);
  const [pickupLocality, setPickupLocality] = useState('');
  const [dropArea, setDropArea] = useState<NcrAreaId>(initialDraft.dropArea);
  const [dropLocality, setDropLocality] = useState('');
  const [loadTierId, setLoadTierId] = useState<LoadTierId>(initialDraft.loadTierId);
  const [labourOptionId, setLabourOptionId] = useState<LabourOptionId>(
    initialDraft.labourOptionId
  );
  const [shiftDate, setShiftDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('Morning (7 AM – 11 AM)');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTruckId(initialDraft.truckId);
      setPickupArea(initialDraft.pickupArea);
      setDropArea(initialDraft.dropArea);
      setLoadTierId(initialDraft.loadTierId);
      setLabourOptionId(initialDraft.labourOptionId);
      setCopied(false);
    }
  }, [isOpen, initialDraft]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTruck = FLEET_TRUCKS.find((t) => t.id === truckId) ?? FLEET_TRUCKS[0];
  const selectedLoad = LOAD_TIERS.find((l) => l.id === loadTierId) ?? LOAD_TIERS[1];
  const selectedLabour =
    LABOUR_OPTIONS.find((o) => o.id === labourOptionId) ?? LABOUR_OPTIONS[0];
  const isOverweightForTataAce =
    truckId === 'tata-ace' && (loadTierId === '1bhk' || loadTierId === '2bhk');

  const fare = calculateLocalLoadEstimate({
    truckId,
    loadTierId,
    pickupArea,
    dropArea,
    labourOptionId,
  });

  const pickupText = pickupLocality.trim()
    ? `${pickupLocality.trim()}, ${pickupArea}`
    : pickupArea;
  const dropText = dropLocality.trim() ? `${dropLocality.trim()}, ${dropArea}` : dropArea;

  const whatsappMessage = [
    `Hello Pareek Packers & Movers, I need a Local Delhi NCR shifting quote:`,
    `• Truck: ${selectedTruck.name} (${selectedTruck.capacityLabel})`,
    `• Pickup: ${pickupText}`,
    `• Drop: ${dropText}`,
    `• Load Weight: ${selectedLoad.label} (${selectedLoad.weightRange})`,
    `• Loading & Unloading Labour: ${selectedLabour.label}`,
    `• Preferred Slot: ${shiftDate} (${timeSlot})`,
    `• Flat Local Estimate: Rs. ${fare.minFare.toLocaleString('en-IN')} – Rs. ${fare.maxFare.toLocaleString('en-IN')} (Indian Rupees)`,
  ].join('\n');

  const whatsappHref = `https://wa.me/${selectedTruck.whatsappDigits}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-xs p-0 md:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full md:max-w-xl max-h-[92vh] bg-light-surface-container-lowest border border-light-outline-variant rounded-t-2xl md:rounded-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 id="quote-modal-title" className="font-title text-lg font-bold text-light-on-surface">
              WhatsApp Shifting Quote
            </h2>
            <p className="text-xs text-light-on-surface-variant">
              Local Delhi NCR only · Operating since {CONTACT_INFO.establishedYear} · Truck &amp;
              optional labour
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote builder"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-light-on-surface-variant hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex flex-col gap-4">
          {/* Truck Selector */}
          <div>
            <span className="block text-xs font-bold text-light-on-surface-variant mb-1.5">
              1. Choose Truck
            </span>
            <div className="grid grid-cols-2 gap-2">
              {FLEET_TRUCKS.map((truck) => {
                const active = truck.id === truckId;
                return (
                  <button
                    key={truck.id}
                    type="button"
                    onClick={() => setTruckId(truck.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-sm font-bold">{truck.name}</span>
                      <span className="font-mono text-xs tabular-nums">{truck.capacityLabel}</span>
                    </div>
                    <span
                      className={`block text-xs mt-0.5 ${
                        active ? 'text-light-on-primary-container' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {truck.deckDimensions}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pickup & Drop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-light-on-surface-variant">
                2. Pickup Region &amp; Locality
              </label>
              <select
                value={pickupArea}
                onChange={(e) => setPickupArea(e.target.value as NcrAreaId)}
                className="min-h-[42px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface"
              >
                {NCR_AREAS.map((area) => (
                  <option key={area.id} value={area.id}>
                    {area.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={pickupLocality}
                onChange={(e) => setPickupLocality(e.target.value)}
                placeholder="Locality / Sector (e.g., Rohini Sec 7)"
                className="min-h-[42px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface placeholder:text-light-outline"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-light-on-surface-variant">
                3. Drop Region &amp; Locality
              </label>
              <select
                value={dropArea}
                onChange={(e) => setDropArea(e.target.value as NcrAreaId)}
                className="min-h-[42px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface"
              >
                {NCR_AREAS.map((area) => (
                  <option key={area.id} value={area.id}>
                    {area.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={dropLocality}
                onChange={(e) => setDropLocality(e.target.value)}
                placeholder="Locality / Sector (e.g., Sector 62)"
                className="min-h-[42px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface placeholder:text-light-outline"
              />
            </div>
          </div>

          {/* Load Size */}
          <div>
            <span className="block text-xs font-bold text-light-on-surface-variant mb-1.5">
              4. Household Load Weight
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {LOAD_TIERS.map((tier) => {
                const active = tier.id === loadTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setLoadTierId(tier.id)}
                    className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span className="block text-xs font-bold">{tier.label}</span>
                    <span className="block text-[11px] font-mono tabular-nums opacity-85">
                      {tier.weightRange}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-light-on-surface-variant mt-1.5">
              Typical items: {selectedLoad.exampleItems}
            </p>
          </div>

          {/* Weight Guidance Warning */}
          {isOverweightForTataAce && (
            <div
              role="status"
              className="flex items-start justify-between gap-3 p-3 rounded-lg bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant text-xs"
            >
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  warning
                </span>
                <span>
                  {selectedLoad.label} ({selectedLoad.weightRange}) often exceeds Tata Ace&apos;s
                  750 kg limit. Bolero Pickup (1,250 kg) is recommended.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTruckId('bolero-pickup')}
                className="px-2.5 py-1 rounded bg-light-primary text-light-on-primary font-bold shrink-0 cursor-pointer"
              >
                Switch
              </button>
            </div>
          )}

          {/* Loading & Unloading Labour */}
          <div>
            <span className="block text-xs font-bold text-light-on-surface-variant mb-1.5">
              5. Loading &amp; Unloading Labour
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {LABOUR_OPTIONS.map((opt) => {
                const active = opt.id === labourOptionId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLabourOptionId(opt.id)}
                    className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span className="block text-xs font-bold">{opt.shortLabel}</span>
                    <span className="block text-[11px] font-mono tabular-nums opacity-85">
                      {opt.chargeInr === 0
                        ? 'Rs. 0'
                        : `+ Rs. ${opt.chargeInr.toLocaleString('en-IN')}`}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-light-on-surface-variant mt-1.5">
              {selectedLabour.description}
            </p>
          </div>

          {/* Schedule */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-light-on-surface-variant">Move Date</span>
              <input
                type="date"
                value={shiftDate}
                onChange={(e) => setShiftDate(e.target.value)}
                className="min-h-[42px] px-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-xs sm:text-sm text-light-on-surface"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-light-on-surface-variant">Time Slot</span>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="min-h-[42px] px-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-xs sm:text-sm text-light-on-surface"
              >
                <option value="Morning (7 AM – 11 AM)">Morning (7–11 AM)</option>
                <option value="Midday (11 AM – 3 PM)">Midday (11 AM–3 PM)</option>
                <option value="Afternoon (3 PM – 7 PM)">Afternoon (3–7 PM)</option>
                <option value="Evening (7 PM – 10 PM)">Evening (7–10 PM)</option>
              </select>
            </label>
          </div>

          {/* Live Fare Breakdown */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-3.5 flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-bold text-light-on-surface-variant">
                Estimated Local Trip Fare (Rupees)
              </span>
              <span className="font-mono text-xl font-bold text-light-primary tabular-nums">
                Rs. {fare.minFare.toLocaleString('en-IN')} – Rs.{' '}
                {fare.maxFare.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-light-on-surface-variant tabular-nums">
              <span>Truck Base: Rs. {fare.baseCharge.toLocaleString('en-IN')}</span>
              <span aria-hidden="true">·</span>
              <span>Load &amp; Zone: Rs. {fare.loadCharge.toLocaleString('en-IN')}</span>
              <span aria-hidden="true">·</span>
              <span>
                Labour ({selectedLabour.shortLabel}): Rs.{' '}
                {fare.labourCharge.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Message Preview */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-light-on-surface-variant">
                WhatsApp Message Preview
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="text-xs font-bold text-light-primary hover:underline cursor-pointer"
              >
                {copied ? 'Copied to clipboard' : 'Copy text'}
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-light-surface-container text-xs font-mono text-light-on-surface whitespace-pre-wrap leading-relaxed border border-light-outline-variant">
              {whatsappMessage}
            </pre>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-light-outline-variant bg-light-surface-container-lowest grid grid-cols-1 sm:grid-cols-2 gap-2.5 shrink-0">
          <a
            href={selectedTruck.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">Call {selectedTruck.phoneDisplay}</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded bg-whatsapp text-on-whatsapp text-sm font-bold hover:bg-whatsapp-hover transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>Open WhatsApp Chat</span>
          </a>
        </div>
      </div>
    </div>
  );
}
