import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const HonestFAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does GPress calculate printing prices?',
      a: 'For standard document and PDF printing, our calculator reads the exact page count directly in your browser. Prices are calculated dynamically based on chosen paper weight (75 to 300 GSM), color mode, single or double-sided sheets, and binding type. There are no hidden retail markups.',
    },
    {
      q: 'What is the difference between In-House, Hybrid, and Outsourced products?',
      a: 'We believe in complete transparency: In-House products (like PDF printing, spiral notes, stickers, greeting cards) are printed and bound in our own studio. Hybrid products (like custom hardcovers and framed art) combine in-house fine art printing with artisan local woodwork or binding. Outsourced products (like screen-printed apparel or specialty multi-layer acrylic decor) are produced through trusted specialty partners with our studio quality inspection.',
    },
    {
      q: 'Can I order just a single copy or small quantities?',
      a: 'Absolutely! We built GPress specifically for students, independent authors, and creators who need small runs—whether it is a single academic revision booklet, 5 copies of a poetry chapbook, or 25 personalized stickers.',
    },
    {
      q: 'How does payment verification work?',
      a: 'We currently support manual payment recording via Easypaisa, JazzCash, Direct Bank Transfer (IBFT/Raast), and Cash for local orders. After placing your order, you can upload your payment receipt or reference. Our studio team verifies the transaction before moving the order into production.',
    },
    {
      q: 'How do you safeguard private documents and manuscripts?',
      a: 'Your uploaded PDF files are stored in private storage with non-guessable paths and are never made publicly accessible. We have an automated file retention policy that purges private files after successful order fulfillment while preserving your invoice and accounting records.',
    },
    {
      q: 'How can I track the progress of my order?',
      a: 'You can use our Track Order page at any time. Simply enter your Order Reference (e.g. #GP-123456) along with your contact phone number to view live production milestones from "Payment Submitted" to "In Production" and "Dispatched".',
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-24 bg-ivory-50 border-t border-sage-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-sage-800 bg-sage-100 px-3 py-1 rounded-full">
            Transparent Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 mt-3">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            Honest information about our materials, production capabilities, and ordering process.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-sage-200/90 overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif font-bold text-charcoal-900 hover:text-sage-800 transition-colors text-sm sm:text-base"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-sage-700 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-charcoal-400 transition-transform shrink-0 ${
                      isOpen ? 'rotate-180 text-sage-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-charcoal-600 font-sans leading-relaxed border-t border-sage-100 pt-3">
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
