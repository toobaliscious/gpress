import React from 'react';
import { PriceBreakdown, PrintJobConfig, PdfFileInfo } from '../../types';
import { formatPKR } from '../../utils/formatters';
import { CityDeliveryInfo, PAKISTAN_CITIES, FREE_DELIVERY_THRESHOLD } from '../../config/cities';
import { ShoppingCart, MessageCircle, Truck, Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface PriceSummaryProps {
  pricing: PriceBreakdown;
  config: PrintJobConfig;
  pdfInfo: PdfFileInfo | null;
  selectedCity: CityDeliveryInfo;
  onCityChange: (city: CityDeliveryInfo) => void;
  onProceedToCheckout: () => void;
}

export const PriceSummary: React.FC<PriceSummaryProps> = ({
  pricing,
  config,
  pdfInfo,
  selectedCity,
  onCityChange,
  onProceedToCheckout,
}) => {
  const whatsappUrl = buildWhatsAppLink({
    pdfInfo: pdfInfo || {
      name: 'Custom Document',
      pageCount: pricing.totalPages,
      size: 0,
    },
    config,
    pricing,
    city: selectedCity.name,
  });

  const freeDeliveryShortfall = Math.max(0, FREE_DELIVERY_THRESHOLD - pricing.subtotal);
  const isFreeDelivery = pricing.deliveryFee === 0;

  return (
    <div className="bg-white rounded-3xl border border-sage-200/90 shadow-float p-6 sm:p-7 space-y-6 sticky top-24">
      {/* Header */}
      <div className="border-b border-sage-100 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-sage-800 bg-sage-100 px-2.5 py-1 rounded-lg">
            Live Quotation
          </span>
          <span className="text-xs text-charcoal-500 font-medium flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-lavender-600" /> Transparent Rates
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 tracking-tight">
            {formatPKR(pricing.grandTotal)}
          </span>
          <span className="text-xs text-charcoal-500 font-medium">
            ({formatPKR(Math.round(pricing.grandTotal / pricing.copies))} / copy)
          </span>
        </div>
      </div>

      {/* Free Delivery Qualification Indicator */}
      <div className={`p-3 rounded-2xl text-xs ${isFreeDelivery ? 'bg-sage-50 border border-sage-200 text-sage-900' : 'bg-ivory-100 border border-sage-200/80 text-charcoal-700'}`}>
        <div className="flex items-center gap-2">
          <Truck className={`w-4 h-4 ${isFreeDelivery ? 'text-sage-700' : 'text-charcoal-500'} shrink-0`} />
          <div className="flex-1">
            {isFreeDelivery ? (
              <span className="font-bold text-sage-800">
                🌿 Free Standard Delivery qualified for orders over Rs. 3,500!
              </span>
            ) : (
              <span>
                Add <strong className="text-charcoal-900">{formatPKR(freeDeliveryShortfall)}</strong> more to unlock <strong>free shipping</strong> across Pakistan.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* City Delivery Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-charcoal-700 block">
          Destination City (Pakistan)
        </label>
        <select
          value={selectedCity.name}
          onChange={(e) => {
            const found = PAKISTAN_CITIES.find((c) => c.name === e.target.value);
            if (found) onCityChange(found);
          }}
          className="w-full text-xs font-medium text-charcoal-800 bg-ivory-50 border border-sage-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-sage-500/20 cursor-pointer"
        >
          {PAKISTAN_CITIES.map((city) => (
            <option key={city.name} value={city.name}>
              {city.name} ({city.province}) — Est. {city.estimatedDays}
            </option>
          ))}
        </select>
      </div>

      {/* Itemized Calculation Breakdown */}
      <div className="space-y-2.5 text-xs border-y border-sage-100 py-4">
        <div className="flex justify-between text-charcoal-600">
          <span>
            Document ({pricing.totalPages} pgs × {pricing.copies} {pricing.copies > 1 ? 'copies' : 'copy'})
          </span>
          <span className="font-semibold text-charcoal-900">{formatPKR(pricing.totalPrintCost)}</span>
        </div>

        <div className="text-[11px] text-charcoal-400 pl-2">
          • {pricing.sheetsNeeded * pricing.copies} sheets ({config.paperSize.toUpperCase()}, {config.paperGsm.replace('_', ' ')})
        </div>

        {pricing.totalBindingCost > 0 && (
          <div className="flex justify-between text-charcoal-600">
            <span>Binding ({pricing.copies} × {formatPKR(pricing.bindingCostPerCopy)})</span>
            <span className="font-semibold text-charcoal-900">{formatPKR(pricing.totalBindingCost)}</span>
          </div>
        )}

        {pricing.totalLaminationCost > 0 && (
          <div className="flex justify-between text-charcoal-600">
            <span>Cover Lamination ({pricing.copies} × {formatPKR(pricing.laminationCostPerCopy)})</span>
            <span className="font-semibold text-charcoal-900">{formatPKR(pricing.totalLaminationCost)}</span>
          </div>
        )}

        {pricing.urgentFee > 0 && (
          <div className="flex justify-between text-peach-700 font-semibold">
            <span>⚡ Urgent Priority (+20%)</span>
            <span>+{formatPKR(pricing.urgentFee)}</span>
          </div>
        )}

        {pricing.discountAmount > 0 && (
          <div className="flex justify-between text-sage-800 font-bold bg-sage-50 p-1.5 rounded-lg border border-sage-200/70">
            <span>🎉 Bulk Discount ({pricing.discountPercent}%)</span>
            <span>-{formatPKR(pricing.discountAmount)}</span>
          </div>
        )}

        <div className="flex justify-between text-charcoal-600 pt-1">
          <span>Courier Shipping ({selectedCity.name})</span>
          <span className="font-semibold text-charcoal-900">
            {pricing.deliveryFee === 0 ? (
              <span className="text-sage-700 font-bold">FREE</span>
            ) : (
              formatPKR(pricing.deliveryFee)
            )}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onProceedToCheckout}
          className="w-full py-3.5 px-4 rounded-2xl font-bold text-white bg-gradient-to-r from-sage-700 via-charcoal-800 to-charcoal-950 hover:from-sage-800 hover:to-black shadow-soft hover:shadow-float active:scale-[0.99] transition-all flex items-center justify-center gap-2 group text-xs tracking-wide"
        >
          <ShoppingCart className="w-4 h-4 text-peach-300" />
          <span>Proceed to Order ({formatPKR(pricing.grandTotal)})</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-2xl font-semibold text-sage-900 bg-sage-100 hover:bg-sage-200 border border-sage-300 transition-all flex items-center justify-center gap-2 text-xs"
        >
          <MessageCircle className="w-4 h-4 text-sage-700" />
          <span>Send Quote to Studio WhatsApp</span>
        </a>
      </div>

      {/* Trust & Transparency */}
      <div className="pt-2 text-[11px] text-charcoal-500 space-y-1.5">
        <div className="flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-sage-700 shrink-0" />
          <span>Manual Easypaisa, JazzCash & IBFT payment recording</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-sage-700 shrink-0" />
          <span>Quality check on every binding and page</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-sage-700 shrink-0" />
          <span>Private PDF retention policy post-delivery</span>
        </div>
      </div>
    </div>
  );
};
