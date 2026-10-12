import React from 'react';
import { PrintJobConfig, BindingType, LaminationType } from '../../types';
import { PAPER_SIZE_OPTIONS, PAPER_GSM_OPTIONS, DEFAULT_PRICING_RATES } from '../../config/pricing';
import { formatPKR } from '../../utils/formatters';
import { Zap } from 'lucide-react';

interface PrintOptionsFormProps {
  config: PrintJobConfig;
  onChange: (updated: Partial<PrintJobConfig>) => void;
  pageCount: number;
}

export const PrintOptionsForm: React.FC<PrintOptionsFormProps> = ({ config, onChange, pageCount }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-base sm:text-lg font-serif font-bold text-charcoal-900 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-sage-700 text-white text-xs flex items-center justify-center font-bold font-sans">
            2
          </span>
          Customize Printing & Bindery Options
        </h3>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Select paper dimensions, stock weight, color output, and artisan finishing.
        </p>
      </div>

      {/* 1. Paper Size & Print Sides */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Paper Size */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
            Paper Size
          </label>
          <div className="grid grid-cols-3 gap-2">
            {PAPER_SIZE_OPTIONS.map((opt) => {
              const isSelected = config.paperSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange({ paperSize: opt.id })}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                      : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-sm font-bold">{opt.label}</span>
                    {opt.popular && (
                      <span className="w-1.5 h-1.5 rounded-full bg-peach-500"></span>
                    )}
                  </div>
                  <span className="text-[10px] text-charcoal-500 block truncate mt-0.5">
                    {opt.id === 'a4' ? 'Standard' : opt.id === 'legal' ? 'Legal/Deeds' : opt.id}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Print Sides (Duplex / Single) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
            Print Sides
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChange({ printSides: 'double' })}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                config.printSides === 'double'
                  ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                  : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">Double-Sided</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sage-200 text-sage-800">
                  Save 5%
                </span>
              </div>
              <p className="text-[10px] text-charcoal-500 mt-1">Both sides of sheet (Duplex)</p>
            </button>

            <button
              type="button"
              onClick={() => onChange({ printSides: 'single' })}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                config.printSides === 'single'
                  ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                  : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
              }`}
            >
              <span className="text-sm font-bold">Single-Sided</span>
              <p className="text-[10px] text-charcoal-500 mt-1">Front side only (1 page / sheet)</p>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Color Mode */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
          Color Output
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => onChange({ colorMode: 'bw' })}
            className={`p-3 rounded-xl border text-left transition-all ${
              config.colorMode === 'bw'
                ? 'border-sage-700 bg-sage-50 text-charcoal-900 ring-2 ring-sage-500/30'
                : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">Black & White</span>
              <span className="text-xs font-semibold text-sage-800">Rs. 4.50 / pg</span>
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1">
              Sharp high-contrast laser monochrome
            </p>
          </button>

          <button
            type="button"
            onClick={() => onChange({ colorMode: 'color' })}
            className={`p-3 rounded-xl border text-left transition-all ${
              config.colorMode === 'color'
                ? 'border-sage-700 bg-sage-50 text-charcoal-900 ring-2 ring-sage-500/30'
                : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold flex items-center gap-1">
                Full Color
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-peach-500 via-sage-500 to-lavender-500"></span>
              </span>
              <span className="text-xs font-semibold text-sage-800">Rs. 18.00 / pg</span>
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1">
              Vibrant photo-grade digital laser print
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              const defaultColorPages = Math.min(5, pageCount);
              onChange({
                colorMode: 'custom_color',
                customColorPagesCount: config.customColorPagesCount || defaultColorPages,
              });
            }}
            className={`p-3 rounded-xl border text-left transition-all ${
              config.colorMode === 'custom_color'
                ? 'border-sage-700 bg-sage-50 text-charcoal-900 ring-2 ring-sage-500/30'
                : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">Selected Color Pages</span>
              <span className="text-xs font-semibold text-peach-700">Economical</span>
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1">
              Specify how many pages contain color graphs
            </p>
          </button>
        </div>

        {/* Custom Color Pages Slider/Input */}
        {config.colorMode === 'custom_color' && (
          <div className="p-3 bg-peach-50/70 border border-peach-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-peach-900">
                Number of Color Pages: <strong className="text-sm">{config.customColorPagesCount || 1}</strong> of {pageCount}
              </span>
              <span className="text-peach-800">
                Remaining {Math.max(0, pageCount - (config.customColorPagesCount || 1))} pages will be B&W
              </span>
            </div>
            <input
              type="range"
              min="1"
              max={pageCount}
              value={config.customColorPagesCount || 1}
              onChange={(e) => onChange({ customColorPagesCount: parseInt(e.target.value) || 1 })}
              className="w-full accent-sage-700 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* 3. Paper Weight (GSM) */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
          Paper Paper Stock / GSM
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {PAPER_GSM_OPTIONS.map((opt) => {
            const isSelected = config.paperGsm === opt.id;
            const surcharge = DEFAULT_PRICING_RATES.gsmSurcharge[opt.id];

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ paperGsm: opt.id })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-sage-700 bg-sage-50 text-charcoal-900 ring-2 ring-sage-500/30'
                    : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{opt.label}</span>
                  {surcharge > 0 ? (
                    <span className="text-[10px] font-semibold text-charcoal-500">
                      +{formatPKR(surcharge)}/sh
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold text-sage-700">Included</span>
                  )}
                </div>
                <p className="text-[10px] text-charcoal-500 mt-1 line-clamp-1">
                  {opt.bestFor}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Binding Style */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
            Binding & Bindery Style
          </label>
          <span className="text-[11px] text-charcoal-500">
            Selected: <strong className="text-charcoal-800">{DEFAULT_PRICING_RATES.bindingRates[config.bindingType]?.name}</strong>
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {(Object.keys(DEFAULT_PRICING_RATES.bindingRates) as BindingType[]).map((typeKey) => {
            const item = DEFAULT_PRICING_RATES.bindingRates[typeKey];
            const isSelected = config.bindingType === typeKey;

            return (
              <button
                key={typeKey}
                type="button"
                onClick={() => onChange({ bindingType: typeKey })}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  isSelected
                    ? 'border-sage-700 bg-sage-50 text-charcoal-900 ring-2 ring-sage-500/30 shadow-xs'
                    : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{item.name}</span>
                </div>
                <div className="text-xs font-semibold text-sage-800 mt-0.5">
                  {item.basePrice === 0 ? 'Free' : formatPKR(item.basePrice)}
                </div>
                <p className="text-[10px] text-charcoal-500 mt-1 line-clamp-2">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Lamination & Urgent Option */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Cover Lamination */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
            Cover Lamination
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(DEFAULT_PRICING_RATES.laminationRates) as LaminationType[]).map((lamKey) => {
              const lam = DEFAULT_PRICING_RATES.laminationRates[lamKey];
              const isSelected = config.lamination === lamKey;
              return (
                <button
                  key={lamKey}
                  type="button"
                  onClick={() => onChange({ lamination: lamKey })}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                    isSelected
                      ? 'border-sage-700 bg-sage-50 text-charcoal-900 font-bold ring-2 ring-sage-500/30'
                      : 'border-sage-200 bg-white hover:border-sage-300 text-charcoal-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{lam.name}</span>
                  </div>
                  <span className="text-[10px] text-sage-800 block mt-0.5">
                    {lam.pricePerCover === 0 ? 'None' : `+${formatPKR(lam.pricePerCover)}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Copies Counter & Urgent Toggle */}
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-charcoal-700 uppercase tracking-wider block">
              Quantity / Number of Copies
            </label>
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-sage-300 rounded-xl overflow-hidden bg-white shadow-xs">
                <button
                  type="button"
                  disabled={config.copies <= 1}
                  onClick={() => onChange({ copies: Math.max(1, config.copies - 1) })}
                  className="w-10 h-10 flex items-center justify-center text-charcoal-700 hover:bg-sage-50 disabled:opacity-30 text-lg font-bold"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={config.copies}
                  onChange={(e) => {
                    const c = parseInt(e.target.value) || 1;
                    onChange({ copies: Math.max(1, c) });
                  }}
                  className="w-16 h-10 text-center font-bold text-charcoal-900 border-x border-sage-200 focus:outline-none focus:bg-sage-50"
                />
                <button
                  type="button"
                  onClick={() => onChange({ copies: config.copies + 1 })}
                  className="w-10 h-10 flex items-center justify-center text-charcoal-700 hover:bg-sage-50 text-lg font-bold"
                >
                  +
                </button>
              </div>

              {/* Bulk discount hint */}
              <div className="text-xs">
                {config.copies >= 10 ? (
                  <span className="text-sage-800 font-bold bg-sage-100 px-2 py-1 rounded-md">
                    🎉 15% Bulk Discount Applied!
                  </span>
                ) : config.copies >= 5 ? (
                  <span className="text-sage-800 font-bold bg-sage-100 px-2 py-1 rounded-md">
                    🎉 10% Bulk Discount Applied!
                  </span>
                ) : config.copies >= 3 ? (
                  <span className="text-sage-800 font-bold bg-sage-100 px-2 py-1 rounded-md">
                    🎉 5% Bulk Discount Applied!
                  </span>
                ) : (
                  <span className="text-charcoal-500">
                    Order 3+ copies for automatic bulk discount
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Urgent Rush Toggle */}
          <div className="pt-1">
            <label className="flex items-center gap-3 p-3 rounded-xl border border-peach-200 bg-peach-50/60 cursor-pointer hover:bg-peach-50 transition-colors">
              <input
                type="checkbox"
                checked={Boolean(config.urgentOrder)}
                onChange={(e) => onChange({ urgentOrder: e.target.checked })}
                className="w-4 h-4 rounded text-peach-600 accent-peach-600"
              />
              <div className="flex-1">
                <span className="text-xs font-bold text-peach-900 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-peach-600 fill-peach-500" />
                  Urgent 24-Hour Express Production (+20%)
                </span>
                <span className="text-[11px] text-peach-800 block mt-0.5">
                  Priority slot in industrial queue. Dispatched within 24 hours.
                </span>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
