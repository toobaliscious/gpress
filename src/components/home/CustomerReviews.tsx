import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: 'Syeda Fatima Zahra',
      role: 'MS Computer Science Candidate',
      institution: 'NUST Islamabad',
      city: 'Islamabad',
      review: 'I had to submit 5 copies of my thesis with gold embossing on tight deadline. PrintOS delivered the next evening in Islamabad. The cover stamping quality and 80 GSM Double-A paper were flawless!',
      rating: 5,
      date: '2 days ago',
      product: 'HEC Thesis Hardcover Binding',
    },
    {
      id: 2,
      name: 'Bilal Khan Tariq',
      role: 'Operations Director',
      institution: 'Apex Technologies',
      city: 'Lahore',
      review: 'The live price calculation is game-changing. No more bargaining with Urdu Bazaar printers. We ordered 1,500 company profile brochures and 20 coil-bound training manuals. Super crisp 1200 DPI colors.',
      rating: 5,
      date: 'Last week',
      product: 'Brochures & Spiral Manuals',
    },
    {
      id: 3,
      name: 'Dr. Hamza Siddiqui',
      role: 'Assistant Professor',
      institution: 'FAST-NUCES',
      city: 'Karachi',
      review: 'We regularly print semester coursepacks and lab manuals. The bulk discount automatically kicked in, and having Cash on Delivery made university departmental procurement hassle-free.',
      rating: 5,
      date: '2 weeks ago',
      product: 'Coursepack Book Printing',
    },
  ];

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            Customer Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Loved by Students & Businesses Across Pakistan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Over 25,000+ documents and personalized items printed with 99.4% on-time delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-50/70 border border-slate-200/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:shadow-lg transition-shadow relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{rev.review}"
                </p>

                <div className="mt-4 pt-3 border-t border-slate-200/60">
                  <span className="inline-block text-[10px] font-semibold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded">
                    {rev.product}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-700 text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    {rev.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {rev.role} • {rev.institution} ({rev.city})
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
