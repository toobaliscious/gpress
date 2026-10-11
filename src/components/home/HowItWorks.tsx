import React from 'react';
import { UploadCloud, Sliders, Calculator, PackageCheck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Upload Your PDF',
      description: 'Upload notes, books, thesis, or brochures. Our browser engine auto-detects page counts in milliseconds.',
      icon: <UploadCloud className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: '02',
      title: 'Customize Print Specs',
      description: 'Choose your desired paper GSM (75 to 300 GSM), color mode, double-sided duplex, and binding style.',
      icon: <Sliders className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: '03',
      title: 'Instant Live Pricing',
      description: 'See an itemized transparent PKR quote including volume bulk discounts and nationwide delivery.',
      icon: <Calculator className="w-6 h-6 text-emerald-600" />,
    },
    {
      step: '04',
      title: 'Doorstep Courier Delivery',
      description: 'Pay via Cash on Delivery (COD) or Raast. Track your order till it arrives safely in protective packaging.',
      icon: <PackageCheck className="w-6 h-6 text-emerald-600" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            How PrintOS Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            No more waiting for print shop quotes or dealing with messy WhatsApp screenshots. Instant quoting and high-speed production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs relative flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-200 group-hover:text-emerald-300 transition-colors">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-xs z-10 text-slate-400 font-bold text-xs flex items-center justify-center">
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
