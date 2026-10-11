import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the instant PDF page counter work?',
      a: 'Our website uses high-performance browser-side parsing. When you choose or drag your PDF, it reads the document structure directly on your device in milliseconds. No data is leaked or sent until you place your order.',
    },
    {
      q: 'Which Pakistani cities do you deliver to?',
      a: 'We deliver nationwide across Pakistan! This includes Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Hyderabad, Abbottabad, and over 200+ secondary cities via our courier partners (TCS, Leopards & Trax).',
    },
    {
      q: 'Are your thesis hardcover bindings compliant with HEC rules?',
      a: 'Yes, 100%. We have standard templates for all major Pakistani universities (NUST, LUMS, FAST, IBA, COMSATS, UET, Punjab University, etc.). You get standard gold or silver foil letter stamping on the front cover and spine, bookmark ribbon, and 80 GSM or 100 GSM bond paper.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We support Cash on Delivery (COD) across Pakistan. You can also pay seamlessly via Direct Bank Transfer (IBFT / Raast) to our official account or mobile wallets including EasyPaisa and JazzCash.',
    },
    {
      q: 'How do you protect the privacy of sensitive or academic documents?',
      a: 'We take data confidentiality very seriously. Your PDFs are kept strictly encrypted in our secure processing queue. Once printing and inspection are finished and the order is dispatched, the uploaded PDF files are permanently erased from our production servers.',
    },
    {
      q: 'How fast will my order arrive?',
      a: 'Standard production and shipping takes 1-2 business days for Lahore, Islamabad, and Rawalpindi, and 2-3 days for Karachi and other cities. If you select "Urgent 24h Production", your job is expedited into our rush queue immediately.',
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything you need to know about placing print orders in Pakistan.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-emerald-700 transition-colors text-sm sm:text-base"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
