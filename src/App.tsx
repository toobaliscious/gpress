import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/home/Hero';
import { ShopByInspiration } from './components/home/ShopByInspiration';
import { CuratedSections } from './components/home/CuratedSections';
import { PrintCalculatorSection } from './components/print-calculator/PrintCalculatorSection';
import { HowGPressWorks } from './components/home/HowGPressWorks';
import { WhyChooseGPress } from './components/home/WhyChooseGPress';
import { CustomCreativeRequestsSection } from './components/home/CustomCreativeRequestsSection';
import { HonestFAQ } from './components/home/HonestFAQ';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloatingButton } from './components/layout/WhatsAppButton';
import { RequestQuoteModal } from './components/common/RequestQuoteModal';
import { OrderTrackingView } from './components/tracking/OrderTrackingView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ProductCategory, InspirationSection } from './types';

export const App: React.FC = () => {
  // Modal states
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<ProductCategory | null>(null);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToInspiration = () => {
    const el = document.getElementById('inspiration');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectInspiration = (section: InspirationSection) => {
    if (section === 'creative') {
      const el = document.getElementById('custom-requests');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    const sectionEl = document.getElementById(section);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      scrollToCalculator();
    }
  };

  const handleOpenCustomRequest = () => {
    setSelectedProductForQuote(null);
    setQuoteModalOpen(true);
  };

  const handleRequestQuoteForProduct = (product: ProductCategory) => {
    setSelectedProductForQuote(product);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900 antialiased selection:bg-sage-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onOpenCalculator={scrollToCalculator}
        onOpenTracking={() => setTrackingOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenCustomRequest={handleOpenCustomRequest}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Tracking View Modal / Full Page Mode */}
        {trackingOpen ? (
          <OrderTrackingView onClose={() => setTrackingOpen(false)} />
        ) : (
          <>
            {/* 1. Attractive GPress Hero */}
            <Hero
              onStartCalculator={scrollToCalculator}
              onExploreInspiration={scrollToInspiration}
              onCustomRequest={handleOpenCustomRequest}
            />

            {/* 2. Shop by Inspiration */}
            <ShopByInspiration onSelectInspiration={handleSelectInspiration} />

            {/* 3 to 7: Curated Sections (Students, Journals, Wall Art, Gifts, Small Business) */}
            <div id="products">
              <CuratedSections
                onOpenCalculator={scrollToCalculator}
                onRequestQuote={handleRequestQuoteForProduct}
              />
            </div>

            {/* Instant PDF Quoting Studio */}
            <PrintCalculatorSection />

            {/* 8. How GPress Works */}
            <HowGPressWorks />

            {/* 9. Why Choose GPress (Honest studio values) */}
            <WhyChooseGPress />

            {/* 10. Custom Creative Requests */}
            <CustomCreativeRequestsSection onOpenCustomRequest={handleOpenCustomRequest} />

            {/* 11. FAQ */}
            <HonestFAQ />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenTracking={() => setTrackingOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* 12. Floating WhatsApp Helpline */}
      <WhatsAppFloatingButton />

      {/* Modals */}
      <RequestQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        product={selectedProductForQuote}
      />

      {adminOpen && (
        <AdminDashboard onClose={() => setAdminOpen(false)} />
      )}
    </div>
  );
};

export default App;
