import React from 'react';
import { ArrowRight, MessageCircle, FileUp, Sparkles, BookOpen, Heart, Palette } from 'lucide-react';
import { GPRESS_BRAND } from '../../config/brand';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface HeroProps {
  onStartCalculator: () => void;
  onExploreInspiration: () => void;
  onCustomRequest: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onStartCalculator,
  onExploreInspiration,
  onCustomRequest,
}) => {
  const whatsappUrl = buildWhatsAppLink({});

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-ivory-100 via-ivory-50 to-sage-50/40 text-charcoal-900 pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-sage-200/60">
      {/* Aesthetic ambient lighting orbs: warm peach, lavender & sage */}
      <div className="absolute top-10 left-1/4 w-[450px] h-[350px] bg-lavender-200/40 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-20 right-10 w-[400px] h-[300px] bg-peach-200/35 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute bottom-5 left-10 w-[350px] h-[250px] bg-sage-200/40 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Headline & Value Propositions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-sage-300/80 text-sage-800 text-xs font-semibold shadow-xs backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-peach-500 animate-pulse"></span>
              <span>{GPRESS_BRAND.fullName} • Artisan Creative & Academic Studio</span>
            </div>

            {/* Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-charcoal-900 leading-[1.18]">
              Your Ideas,{' '}
              <span className="italic font-normal text-gradient-peach">
                Made Real.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-charcoal-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              A modern, aesthetic printing studio in Pakistan for university students, independent authors, journal lovers, and creative entrepreneurs. From instant PDF document calculations to bespoke foil-embossed books and framed prints.
            </p>

            {/* Creative Highlights Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-xs text-charcoal-700">
              <span className="inline-flex items-center gap-1.5 bg-white/70 px-3 py-1.5 rounded-xl border border-sage-200 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
                <span>Warm Ivory & Velvet Papers</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/70 px-3 py-1.5 rounded-xl border border-sage-200 shadow-xs">
                <BookOpen className="w-3.5 h-3.5 text-sage-600" />
                <span>Student-Friendly Pricing</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/70 px-3 py-1.5 rounded-xl border border-sage-200 shadow-xs">
                <Palette className="w-3.5 h-3.5 text-peach-600" />
                <span>Custom Creative Commissions</span>
              </span>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <button
                onClick={onStartCalculator}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-sage-700 via-sage-800 to-charcoal-900 hover:from-sage-800 hover:to-black shadow-soft hover:shadow-float active:scale-95 transition-all flex items-center justify-center gap-2 group text-xs tracking-wide"
              >
                <FileUp className="w-4 h-4 text-peach-300" />
                <span>Instant PDF Price Calculator</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreInspiration}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-semibold text-charcoal-800 bg-white hover:bg-ivory-100 border border-sage-300/80 shadow-xs transition-all flex items-center justify-center gap-2 text-xs"
              >
                <span>Shop by Inspiration</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl font-semibold text-sage-800 bg-sage-100 hover:bg-sage-200 border border-sage-300 transition-all flex items-center justify-center gap-2 text-xs"
              >
                <MessageCircle className="w-4 h-4 text-sage-700" />
                <span>WhatsApp Studio</span>
              </a>
            </div>

            {/* Honest pre-launch pledge */}
            <div className="pt-2 text-xs text-charcoal-500 flex items-center justify-center lg:justify-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-500"></span>
              <span>
                Transparent pricing • No hidden setup charges • Every order handled with artisan care
              </span>
            </div>
          </div>

          {/* Right Column: Visual Aesthetic Card Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Main Card */}
              <div className="bg-white/95 rounded-3xl p-6 sm:p-7 shadow-float border border-sage-200/90 relative z-10 space-y-5">
                <div className="flex items-center justify-between border-b border-sage-100 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sage-800 bg-sage-100 px-2.5 py-1 rounded-lg">
                    Studio Spotlight
                  </span>
                  <span className="text-xs font-serif italic text-charcoal-500">
                    Artisan Craftsmanship
                  </span>
                </div>

                {/* Aesthetic Showcase Preview */}
                <div className="bg-gradient-to-br from-ivory-100 to-lavender-50 rounded-2xl p-4 border border-lavender-200/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-serif font-bold text-charcoal-900">
                        Custom Hardcover & Study Notebooks
                      </p>
                      <p className="text-[11px] text-charcoal-600 mt-0.5">
                        Double-A 80 GSM or Cream Book Paper
                      </p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-peach-100 text-peach-800">
                      Popular
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="bg-white/80 p-2.5 rounded-xl border border-sage-200/60">
                      <span className="text-[10px] text-charcoal-400 block font-medium">Binding</span>
                      <strong className="text-charcoal-800 font-serif">Gold Embossed / Coil</strong>
                    </div>
                    <div className="bg-white/80 p-2.5 rounded-xl border border-sage-200/60">
                      <span className="text-[10px] text-charcoal-400 block font-medium">Page Rates</span>
                      <strong className="text-sage-700">From Rs. 4.50 / page</strong>
                    </div>
                  </div>
                </div>

                {/* Instant Quote Callout */}
                <div className="p-4 bg-sage-50/80 rounded-2xl border border-sage-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-sage-800 font-bold block">
                      Live Calculator Ready
                    </span>
                    <span className="text-sm font-semibold text-charcoal-900">
                      Upload PDF for Instant Quoting
                    </span>
                  </div>
                  <button
                    onClick={onStartCalculator}
                    className="px-3 py-1.5 rounded-xl bg-sage-700 hover:bg-sage-800 text-white font-bold text-xs transition-colors"
                  >
                    Open Studio
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-charcoal-500 pt-1">
                  <span>Lahore, Karachi & Nationwide Delivery</span>
                  <button
                    onClick={onCustomRequest}
                    className="text-peach-700 font-semibold hover:underline"
                  >
                    Custom Request →
                  </button>
                </div>
              </div>

              {/* Floating aesthetic accent tag */}
              <div className="absolute -bottom-4 -right-4 bg-lavender-100 text-lavender-900 px-4 py-2 rounded-2xl shadow-md border border-lavender-300 text-xs font-semibold hidden sm:flex items-center gap-1.5 z-20">
                <Heart className="w-3.5 h-3.5 text-lavender-600 fill-lavender-600" />
                <span>Crafted for creators & readers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
