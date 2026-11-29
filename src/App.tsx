import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { FleetSection } from './components/FleetSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { PricingAndAreasSection } from './components/PricingAndAreasSection';
import { WhatsAppQuoteModal, type QuoteDraft } from './components/WhatsAppQuoteModal';
import { type TruckId } from './data/fleetAndRoutes';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDraft, setQuoteDraft] = useState<QuoteDraft>({
    truckId: 'tata-ace',
    pickupArea: 'Delhi',
    dropArea: 'Noida',
    loadTierId: '1rk',
    labourOptionId: '2-helpers',
  });

  const handleOpenQuote = () => {
    setQuoteModalOpen(true);
  };

  const handleSelectTruckForQuote = (truckId: TruckId) => {
    setQuoteDraft((prev) => ({
      ...prev,
      truckId,
      loadTierId: truckId === 'bolero-pickup' ? '1bhk' : '1rk',
      labourOptionId: truckId === 'bolero-pickup' ? '2-helpers' : prev.labourOptionId,
    }));
    setQuoteModalOpen(true);
  };

  const handleOpenQuoteWithPreset = (preset: Partial<QuoteDraft>) => {
    setQuoteDraft((prev) => ({
      ...prev,
      ...preset,
    }));
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0 bg-light-surface text-light-on-surface">
      <Header onOpenQuote={handleOpenQuote} />

      <main className="flex-1 flex flex-col gap-8 md:gap-12">
        <HeroSection onOpenQuote={handleOpenQuote} />
        <FleetSection onSelectTruckForQuote={handleSelectTruckForQuote} />
        <PricingAndAreasSection onOpenQuoteWithPreset={handleOpenQuoteWithPreset} />
        <ContactFooter />
      </main>

      <MobileStickyBar onOpenQuote={handleOpenQuote} />

      <WhatsAppQuoteModal
        isOpen={quoteModalOpen}
        initialDraft={quoteDraft}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
