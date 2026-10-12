import React from 'react';
import { Sparkles, MessageCircle, Send, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface CustomCreativeRequestsSectionProps {
  onOpenCustomRequest: () => void;
}

export const CustomCreativeRequestsSection: React.FC<CustomCreativeRequestsSectionProps> = ({
  onOpenCustomRequest,
}) => {
  const whatsappUrl = buildWhatsAppLink({});

  return (
    <section id="custom-requests" className="py-16 sm:py-24 bg-gradient-to-br from-ivory-100 via-lavender-50/50 to-peach-50/40 border-t border-sage-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 rounded-3xl p-8 sm:p-12 border border-sage-200 shadow-float relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-peach-200/30 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-lavender-200/30 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-peach-900 bg-peach-100 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-peach-600" />
              Special Projects & Bespoke Studio Commissions
            </span>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 mt-4 leading-tight">
              Have an Idea Not Listed in Our Standard Catalog?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-charcoal-700 leading-relaxed">
              We frequently produce specialized projects—from handmade thread-bound journals and textured restaurant menus to wedding stationery suites, custom slipcases, and limited-edition art portfolios.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-charcoal-600">
              <span className="bg-ivory-100 px-3 py-1.5 rounded-xl border border-sage-200">
                ✨ Custom Paper Stocks & Textures
              </span>
              <span className="bg-ivory-100 px-3 py-1.5 rounded-xl border border-sage-200">
                ✨ Special Foil Stamping & Embossing
              </span>
              <span className="bg-ivory-100 px-3 py-1.5 rounded-xl border border-sage-200">
                ✨ Non-Standard Book Dimensions
              </span>
              <span className="bg-ivory-100 px-3 py-1.5 rounded-xl border border-sage-200">
                ✨ Society & Book Club Merchandise
              </span>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenCustomRequest}
                className="px-6 py-3.5 rounded-2xl font-bold text-xs text-white bg-sage-800 hover:bg-charcoal-900 shadow-soft hover:shadow-float transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-peach-300" />
                <span>Submit Custom Project Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl font-semibold text-xs text-charcoal-800 bg-ivory-100 hover:bg-ivory-200 border border-sage-300 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-sage-700" />
                <span>Discuss Vision on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
