import { useState } from 'react';
import {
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

interface PricingAndAreasSectionProps {
  onOpenQuoteWithPreset: (preset: {
    truckId?: TruckId;
    pickupArea?: NcrAreaId;
    dropArea?: NcrAreaId;
    loadTierId?: LoadTierId;
    labourOptionId?: LabourOptionId;
  }) => void;
}

export function PricingAndAreasSection({ onOpenQuoteWithPreset }: PricingAndAreasSectionProps) {
  const [selectedAreaId, setSelectedAreaId] = useState<NcrAreaId>('Delhi');
  const [estTruck, setEstTruck] = useState<TruckId>('tata-ace');
  const [estPickup, setEstPickup] = useState<NcrAreaId>('Delhi');
  const [estDrop, setEstDrop] = useState<NcrAreaId>('Noida');
  const [estLoad, setEstLoad] = useState<LoadTierId>('1rk');
  const [estLabour, setEstLabour] = useState<LabourOptionId>('2-helpers');

  const activeArea = NCR_AREAS.find((a) => a.id === selectedAreaId) ?? NCR_AREAS[0];
  const activeLabour =
    LABOUR_OPTIONS.find((o) => o.id === estLabour) ?? LABOUR_OPTIONS[0];
  const fare = calculateLocalLoadEstimate({
    truckId: estTruck,
    loadTierId: estLoad,
    pickupArea: estPickup,
    dropArea: estDrop,
    labourOptionId: estLabour,
  });

  return (
    <>
      {/* Local Load & Labour Pricing + Interactive Fare Estimator */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] text-light-on-surface">
            Local Load &amp; Labour Pricing
          </h2>
          <p className="font-body text-sm md:text-base text-light-on-surface-variant">
            Simple flat local trip rates in Indian Rupees (INR) based on load weight, NCR zone, and
            optional loading/unloading labour.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Three Pricing Factor Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                scale
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  1. Weight Load
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  Matched to Tata Ace (up to 750 kg) or Bolero Pickup (up to 1,250 kg).
                </p>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                location_city
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  2. Local NCR Trip
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  Fixed local Delhi NCR quote agreed upfront between your pickup and drop
                  localities—operating locally since 2016.
                </p>
              </div>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                groups
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  3. Loading &amp; Unloading Labour
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                  Optional 1–3 trained helpers from Rs. 500 per helper, or choose Truck Only if you
                  handle loading yourself.
                </p>
              </div>
            </article>
          </div>

          {/* Interactive Local Fare Estimator */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-surface-container">
              <h3 className="font-title text-base md:text-lg font-bold text-light-on-surface">
                Quick Local Fare Estimator
              </h3>
              <span className="text-xs font-bold text-light-secondary">
                Local Only · Truck &amp; Labour
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Truck Segmented Control */}
              <div className="sm:col-span-2">
                <span className="block text-xs font-bold text-light-on-surface-variant mb-1.5">
                  Select Truck
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-light-surface-container-low rounded-lg border border-light-outline-variant">
                  {FLEET_TRUCKS.map((truck) => {
                    const active = estTruck === truck.id;
                    return (
                      <button
                        key={truck.id}
                        type="button"
                        onClick={() => setEstTruck(truck.id)}
                        className={`px-3 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : 'text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {truck.name} ({truck.capacityLabel})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pickup & Drop */}
              <label className="flex flex-col gap-1">
                <span className="text-xs font-bold text-light-on-surface-variant">Pickup Area</span>
                <select
                  value={estPickup}
                  onChange={(e) => setEstPickup(e.target.value as NcrAreaId)}
                  className="min-h-[44px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface font-body"
                >
                  {NCR_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-bold text-light-on-surface-variant">Drop Area</span>
                <select
                  value={estDrop}
                  onChange={(e) => setEstDrop(e.target.value as NcrAreaId)}
                  className="min-h-[44px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface font-body"
                >
                  {NCR_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.label}
                    </option>
                  ))}
                </select>
              </label>

              {/* Load Tier */}
              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="text-xs font-bold text-light-on-surface-variant">
                  Household Load Weight
                </span>
                <select
                  value={estLoad}
                  onChange={(e) => {
                    const nextLoad = e.target.value as LoadTierId;
                    setEstLoad(nextLoad);
                    if (nextLoad === '1bhk' || nextLoad === '2bhk') {
                      setEstTruck('bolero-pickup');
                    }
                  }}
                  className="min-h-[44px] px-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-sm text-light-on-surface font-body"
                >
                  {LOAD_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.label} ({tier.weightRange}) — {tier.exampleItems}
                    </option>
                  ))}
                </select>
              </label>

              {/* Labour Option */}
              <div className="sm:col-span-2">
                <span className="block text-xs font-bold text-light-on-surface-variant mb-1.5">
                  Loading &amp; Unloading Labour
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {LABOUR_OPTIONS.map((opt) => {
                    const active = estLabour === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setEstLabour(opt.id)}
                        className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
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
              </div>
            </div>

            {/* Result Strip */}
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="block text-xs text-light-on-surface-variant">
                  Estimated Fare in Rupees ({estPickup} → {estDrop} · {activeLabour.shortLabel})
                </span>
                <span className="font-mono text-xl md:text-2xl font-bold text-light-primary tabular-nums">
                  Rs. {fare.minFare.toLocaleString('en-IN')} – Rs.{' '}
                  {fare.maxFare.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenQuoteWithPreset({
                    truckId: estTruck,
                    pickupArea: estPickup,
                    dropArea: estDrop,
                    loadTierId: estLoad,
                    labourOptionId: estLabour,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded bg-whatsapp text-on-whatsapp text-sm font-bold hover:bg-whatsapp-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Send on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Delhi NCR Local Areas */}
      <section id="areas" className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] text-light-on-surface">
            Delhi NCR Local Areas
          </h2>
          <p className="font-body text-sm md:text-base text-light-on-surface-variant">
            Local shifting only within Delhi NCR. Select a region to pre-fill your pickup or drop.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Delhi NCR service regions"
          className="flex flex-wrap gap-2"
        >
          {NCR_AREAS.map((area) => {
            const isSelected = area.id === selectedAreaId;
            return (
              <button
                key={area.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedAreaId(area.id)}
                className={`px-4 py-2 min-h-[44px] rounded-lg text-sm font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {area.label}
              </button>
            );
          })}
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <h3 className="font-title text-base font-bold text-light-on-surface">
                {activeArea.label} Local Dispatch Zone
              </h3>
              <span className="text-xs text-light-on-surface-variant">· Local NCR shifts only</span>
            </div>
            <p className="text-sm text-light-on-surface-variant">{activeArea.note}</p>
            <p className="text-xs text-light-primary font-bold pt-0.5">
              Key hubs: {activeArea.hubs.join(' · ')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenQuoteWithPreset({
                  pickupArea: activeArea.id,
                  dropArea: estDrop,
                })
              }
              className="px-3.5 py-2 min-h-[44px] rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary text-xs sm:text-sm font-bold hover:border-light-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Set as Pickup
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenQuoteWithPreset({
                  pickupArea: estPickup,
                  dropArea: activeArea.id,
                })
              }
              className="px-3.5 py-2 min-h-[44px] rounded bg-light-primary text-light-on-primary text-xs sm:text-sm font-bold hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
            >
              Set as Drop
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
