import React from 'react';
import { UploadCloud, Sliders, Calculator, PackageCheck } from 'lucide-react';

export const HowGPressWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Explore or Upload',
      description: 'Choose a curated product from our inspiration catalog or upload your PDF document for instant page detection.',
      icon: <UploadCloud className="w-6 h-6 text-sage-700" />,
    },
    {
      step: '02',
      title: 'Choose Paper & Finishes',
      description: 'Select paper weight (75–300 GSM), monochrome or vibrant color, binding style (coil, wire-o, or hardcover), and cover lamination.',
      icon: <Sliders className="w-6 h-6 text-lavender-700" />,
    },
    {
      step: '03',
      title: 'Transparent Pricing',
      description: 'See instant live PKR rates for verified printing options, or receive a quick WhatsApp estimate for bespoke creative commissions.',
      icon: <Calculator className="w-6 h-6 text-peach-700" />,
    },
    {
      step: '04',
      title: 'Hand-Packed Delivery',
      description: 'Every order is inspected, securely packed in protective mailers, and dispatched across Pakistan with delivery tracking.',
      icon: <PackageCheck className="w-6 h-6 text-sage-700" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-ivory-100/60 border-t border-sage-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-sage-800 bg-sage-100 px-3 py-1 rounded-full">
            Our Studio Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 mt-3">
            How GPress Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            Thoughtful digital printing without the headache of crowded markets or unpredictable quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-sage-200/80 shadow-xs relative flex flex-col justify-between hover:shadow-soft transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-ivory-100 border border-sage-200/60 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-serif font-black text-sage-300 group-hover:text-sage-600 transition-colors">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-charcoal-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-ivory-50 border border-sage-300 z-10 text-sage-600 text-xs flex items-center justify-center font-bold">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
