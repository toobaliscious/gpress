import React from 'react';
import { BookMarked, CheckCircle2, Award, Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface ThesisSectionProps {
  onStartThesisOrder: () => void;
}

export const ThesisSection: React.FC<ThesisSectionProps> = ({ onStartThesisOrder }) => {
  const whatsappUrl = buildWhatsAppLink({});

  const universities = [
    'NUST', 'LUMS', 'FAST-NUCES', 'IBA Karachi', 'COMSATS', 'UET Lahore', 'Punjab University', 'GIKI', 'SZABIST', 'Quaid-i-Azam University'
  ];

  return (
    <section id="thesis" className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>HEC Compliant Thesis & Dissertation Specialists</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Master & PhD Thesis Hardcover with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-400">
                Gold Foil Embossing
              </span>
            </h2>

            <p className="text-base text-slate-300 leading-relaxed font-normal">
              Meet your university’s exact submission deadlines and binding standards. We produce durable leatherette hardbound books with metallic gold or silver lettering on the front cover and spine.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>80 GSM or 100 GSM Bond Paper</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Gold/Silver Foil Spine Lettering</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Navy Blue, Black, Green & Maroon</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Overnight 24h Rush Service</span>
              </div>
            </div>

            {/* University Pills */}
            <div className="pt-2">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
                Trusted by graduating scholars from:
              </p>
              <div className="flex flex-wrap gap-2">
                {universities.map((uni) => (
                  <span
                    key={uni}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700/80"
                  >
                    {uni}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={onStartThesisOrder}
                className="px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-amber-400/20"
              >
                <BookMarked className="w-4 h-4" />
                <span>Order Thesis Hardcover (from Rs. 750)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl font-semibold text-emerald-300 bg-white/5 hover:bg-white/10 border border-emerald-500/30 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Ask Thesis Guidelines</span>
              </a>
            </div>
          </div>

          {/* Right Visual Representation */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              {/* Hardcover Graphic Card */}
              <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-blue-950 rounded-3xl p-8 border border-amber-500/30 shadow-2xl relative space-y-6">
                <div className="border border-amber-400/40 rounded-2xl p-6 text-center space-y-4 bg-black/30">
                  <span className="text-[10px] tracking-widest text-amber-300 font-serif uppercase">
                    UNIVERSITY OF ENGINEERING & TECHNOLOGY
                  </span>
                  <div className="py-4">
                    <h4 className="text-base font-serif font-bold text-amber-200 tracking-wide uppercase leading-snug">
                      INVESTIGATION OF ARTIFICIAL INTELLIGENCE IN AUTOMATED PRINT LOGISTICS
                    </h4>
                    <p className="text-xs font-serif text-amber-300/80 mt-3">
                      A DISSERTATION SUBMITTED FOR THE DEGREE OF MASTER OF SCIENCE
                    </p>
                  </div>
                  <div className="border-t border-amber-400/30 pt-3 text-[11px] font-serif text-amber-200">
                    BY: MUHAMMAD HASSAN • 2026
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 pt-2">
                  <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                    <Sparkles className="w-4 h-4" /> Gold Leaf Stamp
                  </span>
                  <span>Ribbon Marker Included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
