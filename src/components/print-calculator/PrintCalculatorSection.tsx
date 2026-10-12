import React, { useState, useMemo } from 'react';
import { PrintJobConfig, PdfFileInfo, CustomerOrderData } from '../../types';
import { PAKISTAN_CITIES, CityDeliveryInfo } from '../../config/cities';
import { calculatePrintPrice } from '../../utils/priceCalculator';
import { PdfUploader } from './PdfUploader';
import { PrintOptionsForm } from './PrintOptionsForm';
import { PriceSummary } from './PriceSummary';
import { CustomerCheckoutModal } from './CustomerCheckoutModal';
import { Calculator } from 'lucide-react';
import { GPRESS_BRAND } from '../../config/brand';

export const PrintCalculatorSection: React.FC<{ onOrderPlacedSuccess?: (order: CustomerOrderData) => void }> = ({
  onOrderPlacedSuccess,
}) => {
  const [pdfInfo, setPdfInfo] = useState<PdfFileInfo | null>(null);
  const [pageCount, setPageCount] = useState<number>(24);
  const [selectedCity, setSelectedCity] = useState<CityDeliveryInfo>(PAKISTAN_CITIES[0]); // Lahore
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [config, setConfig] = useState<PrintJobConfig>({
    paperSize: 'a4',
    colorMode: 'bw',
    paperGsm: '80gsm_premium',
    printSides: 'double',
    bindingType: 'spiral',
    lamination: 'none',
    copies: 1,
    urgentOrder: false,
  });

  const handlePdfLoaded = (info: PdfFileInfo) => {
    setPdfInfo(info);
    setPageCount(info.pageCount);
  };

  const handleClearPdf = () => {
    setPdfInfo(null);
    setPageCount(10);
  };

  const handleConfigChange = (updated: Partial<PrintJobConfig>) => {
    setConfig((prev) => ({ ...prev, ...updated }));
  };

  // Pure live pricing calculation
  const pricing = useMemo(() => {
    return calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: selectedCity.standardFee,
    });
  }, [pageCount, config, selectedCity]);

  const handleOrderPlaced = (order: CustomerOrderData) => {
    if (onOrderPlacedSuccess) {
      onOrderPlacedSuccess(order);
    }
  };

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-ivory-100/60 relative overflow-hidden border-t border-sage-200/80">
      {/* Soft ambient background orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-lavender-200/25 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-sage-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-sage-600" />
            <span>{GPRESS_BRAND.name} Document Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 tracking-tight">
            Instant PDF Price Calculator
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            Upload your PDF document to detect pages automatically, or configure your desired paper GSM, duplex print, and binding.
          </p>
        </div>

        {/* Studio Grid: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7-8 cols): Step 1 Upload & Step 2 Customization */}
          <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl border border-sage-200/90 shadow-soft p-6 sm:p-8 space-y-8">
            <PdfUploader
              pdfInfo={pdfInfo}
              onPdfLoaded={handlePdfLoaded}
              onClearPdf={handleClearPdf}
              pageCount={pageCount}
              onPageCountChange={setPageCount}
            />

            <hr className="border-sage-100" />

            <PrintOptionsForm
              config={config}
              onChange={handleConfigChange}
              pageCount={pageCount}
            />
          </div>

          {/* Right Column (4-5 cols): Live Quotation Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4">
            <PriceSummary
              pricing={pricing}
              config={config}
              pdfInfo={pdfInfo}
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
              onProceedToCheckout={() => setIsCheckoutOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <CustomerCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        pdfInfo={pdfInfo}
        config={config}
        pricing={pricing}
        selectedCity={selectedCity}
        onOrderPlaced={handleOrderPlaced}
      />
    </section>
  );
};
