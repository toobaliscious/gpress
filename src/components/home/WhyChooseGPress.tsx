import React from 'react';
import { ShieldCheck, Sparkles, HeartHandshake, Eye, Clock, BookOpen } from 'lucide-react';
import { GPRESS_BRAND } from '../../config/brand';

export const WhyChooseGPress: React.FC = () => {
  const values = [
    {
      title: 'Warm Ivory & Tactile Stocks',
      description: 'We prioritize paper feel. No flimsy transparent sheets—our standard starts at crisp 80 GSM, extending to archival art card and cream book stocks.',
      icon: <Sparkles className="w-5 h-5 text-peach-600" />,
      tag: 'Material Quality',
    },
    {
      title: 'Student & Creator Friendly',
      description: 'Whether you need a single spiral-bound revision booklet or a limited 10-copy run of your poetry chapbook, we welcome small-batch orders with respect.',
      icon: <BookOpen className="w-5 h-5 text-sage-700" />,
      tag: 'Short Run',
    },
    {
      title: 'Transparent, Predictable Rates',
      description: 'No haggling or sudden shop surcharges. You see exact per-page calculations, duplex discounts, and binding costs before placing your order.',
      icon: <Eye className="w-5 h-5 text-lavender-700" />,
      tag: 'No Hidden Fees',
    },
    {
      title: 'Direct WhatsApp Consultation',
      description: 'Speak directly with our studio makers on WhatsApp to share custom design notes, paper preferences, or urgent deadline questions.',
      icon: <HeartHandshake className="w-5 h-5 text-sage-700" />,
      tag: 'Human Support',
    },
    {
      title: 'Confidential PDF Handling',
      description: 'Your academic papers, manuscripts, and proprietary artwork are held privately. We enforce a strict lifecycle policy to purge files post-delivery.',
      icon: <ShieldCheck className="w-5 h-5 text-sage-700" />,
      tag: 'Privacy First',
    },
    {
      title: 'Hand-Inspected Finishing',
      description: 'Every spine, coil, cut edge, and lamination sleeve is manually reviewed for alignment and cleanliness before it is packed for shipment.',
      icon: <Clock className="w-5 h-5 text-peach-600" />,
      tag: 'Studio Care',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-sage-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-sage-800 bg-sage-100 px-3 py-1 rounded-full">
            Our Studio Values
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 mt-3">
            Why Choose {GPRESS_BRAND.fullName}?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            We built GPress to eliminate the frustration of low-quality photocopy shops and overpriced commercial offset runs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="p-6 sm:p-7 rounded-3xl bg-ivory-50/80 border border-sage-200/80 hover:border-sage-400 hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-sage-200 flex items-center justify-center shadow-xs">
                    {v.icon}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sage-100 text-sage-800">
                    {v.tag}
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-charcoal-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
