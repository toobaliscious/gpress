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
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-premium p-6 sm:p-7 space-y-6 sticky top-24">
      {/* Header */}
      <div className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-lg">
            Live Quotation
          </span>
          <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> All Taxes Included
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {formatPKR(pricing.grandTotal)}
          </span>
          <span className="text-xs text-slate-500 font-medium">
            ({formatPKR(Math.round(pricing.grandTotal / pricing.copies))} / copy)
          </span>
        </div>
      </div>

      {/* Free Delivery Banner / Progress */}
      <div className={`p-3 rounded-2xl text-xs ${isFreeDelivery ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-slate-50 border border-slate-200 text-slate-700'}`}>
        <div className="flex items-center gap-2">
          <Truck className={`w-4 h-4 ${isFreeDelivery ? 'text-emerald-600' : 'text-slate-500'} shrink-0`} />
          <div className="flex-1">
            {isFreeDelivery ? (
              <span className="font-bold text-emerald-800">
                🎉 Congratulations! Free Standard Nationwide Delivery applied!
              </span>
            ) : (
              <span>
                Add <strong className="text-slate-900">{formatPKR(freeDeliveryShortfall)}</strong> more to get <strong>FREE delivery</strong> across Pakistan!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* City Delivery Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 block">
          Destination City (Pakistan)
        </label>
        <select
          value={selectedCity.name}
          onChange={(e) => {
            const found = PAKISTAN_CITIES.find((c) => c.name === e.target.value);
            if (found) onCityChange(found);
          }}
          className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer"
        >
          {PAKISTAN_CITIES.map((city) => (
            <option key={city.name} value={city.name}>
              {city.name} ({city.province}) — Est. {city.estimatedDays}
            </option>
          ))}
        </select>
      </div>

      {/* Itemized Calculation Breakdown */}
      <div className="space-y-2.5 text-xs border-y border-slate-100 py-4">
        <div className="flex justify-between text-slate-600">
          <span>
            Document Specs ({pricing.totalPages} pgs × {pricing.copies} {pricing.copies > 1 ? 'copies' : 'copy'})
          </span>
          <span className="font-semibold text-slate-900">{formatPKR(pricing.totalPrintCost)}</span>
        </div>

        <div className="text-[11px] text-slate-400 pl-2">
          • {pricing.sheetsNeeded * pricing.copies} physical sheets ({config.paperSize.toUpperCase()}, {config.paperGsm.replace('_', ' ')})
        </div>

        {pricing.totalBindingCost > 0 && (
          <div className="flex justify-between text-slate-600">
            <span>Binding ({pricing.copies} × {formatPKR(pricing.bindingCostPerCopy)})</span>
            <span className="font-semibold text-slate-900">{formatPKR(pricing.totalBindingCost)}</span>
          </div>
        )}

        {pricing.totalLaminationCost > 0 && (
          <div className="flex justify-between text-slate-600">
            <span>Cover Lamination ({pricing.copies} × {formatPKR(pricing.laminationCostPerCopy)})</span>
            <span className="font-semibold text-slate-900">{formatPKR(pricing.totalLaminationCost)}</span>
          </div>
        )}

        {pricing.urgentFee > 0 && (
          <div className="flex justify-between text-amber-700 font-medium">
            <span>⚡ Urgent 24h Queue (+20%)</span>
            <span>+{formatPKR(pricing.urgentFee)}</span>
          </div>
        )}

        {pricing.discountAmount > 0 && (
          <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50/70 p-1.5 rounded-lg">
            <span>🎉 Bulk Discount ({pricing.discountPercent}%)</span>
            <span>-{formatPKR(pricing.discountAmount)}</span>
          </div>
        )}

        <div className="flex justify-between text-slate-600 pt-1">
          <span>Shipping to {selectedCity.name}</span>
          <span className="font-semibold text-slate-900">
            {pricing.deliveryFee === 0 ? (
              <span className="text-emerald-700 font-bold">FREE</span>
            ) : (
              formatPKR(pricing.deliveryFee)
            )}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Primary Checkout Button */}
        <button
          type="button"
          onClick={onProceedToCheckout}
          className="w-full py-3.5 px-4 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 shadow-md shadow-emerald-700/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 group text-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Proceed to Order ({formatPKR(pricing.grandTotal)})</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* WhatsApp Quick Order Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 rounded-2xl font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all flex items-center justify-center gap-2 text-xs"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600" />
          <span>Send Quote to WhatsApp</span>
        </a>
      </div>

      {/* Trust Badges */}
      <div className="pt-2 text-[11px] text-slate-500 space-y-1.5">
        <div className="flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Cash on Delivery (COD) & Raast accepted</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>100% Reprint Guarantee on printing defects</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Files automatically erased after job dispatch</span>
        </div>
      </div>
    </div>
  );
};
