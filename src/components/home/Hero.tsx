import React from 'react';
import { ArrowRight, MessageCircle, FileUp, CheckCircle2, ShieldCheck, Truck, Star } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface HeroProps {
  onStartCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartCalculator }) => {
  const whatsappUrl = buildWhatsAppLink({});

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 sm:pt-20 sm:pb-32">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-emerald-600/20 to-teal-400/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Pakistan’s #1 Automated Online Print Engine</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Professional Printing & Custom Products,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                Delivered Across Pakistan.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Upload your PDF document for instant page counting and transparent PKR quotation. From HEC-compliant thesis hardcovers to custom notebooks and corporate marketing collateral.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Starts at Rs. 4.50 / page</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>HEC Approved Gold Embossing</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Cash on Delivery (COD)</span>
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <button
                onClick={onStartCalculator}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 group text-sm"
              >
                <FileUp className="w-4 h-4" />
                <span>Upload PDF & Calculate Price</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl font-semibold text-emerald-300 bg-white/5 hover:bg-white/10 border border-emerald-500/30 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Rating summary */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3">
              <div className="flex -space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                ))}
              </div>
              <span className="text-xs text-slate-400">
                Rated <strong className="text-white">4.9/5</strong> by students from LUMS, NUST, FAST & IBA
              </span>
            </div>
          </div>

          {/* Right Column: Visual Mockup Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Card Container */}
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-7 shadow-2xl backdrop-blur-xl relative z-10 space-y-5">
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                    STATUS: LIVE QUOTING
                  </span>
                </div>

                {/* Sample Document Box */}
                <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex items-center gap-3.5">
                  <div className="w-12 h-14 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0">
                    PDF
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white truncate">Final_MS_Thesis_v3.pdf</p>
                    <p className="text-[11px] text-emerald-400 mt-0.5">Auto-Detected: 114 Pages</p>
                    <p className="text-[10px] text-slate-400">Double-Sided • 80 GSM Bond</p>
                  </div>
                  <span className="text-xs font-bold text-white bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                    A4
                  </span>
                </div>

                {/* Option Badges */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Binding Style</span>
                    <span className="font-bold text-amber-300">Gold Hardcover</span>
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 block">Delivery Zone</span>
                    <span className="font-bold text-white">Lahore (1 Day)</span>
                  </div>
                </div>

                {/* Price Display */}
                <div className="bg-gradient-to-r from-emerald-950/70 to-teal-950/70 border border-emerald-800/80 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold block">
                      Live Price Estimate
                    </span>
                    <span className="text-2xl font-black text-white">Rs. 1,480</span>
                  </div>
                  <button
                    onClick={onStartCalculator}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
                  >
                    Customize Now
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Confidential
                  </span>
                  <span>Dispatched in 24 Hours</span>
                </div>
              </div>

              {/* Floating accent card */}
              <div className="absolute -bottom-5 -left-5 bg-emerald-600 text-white p-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-bold border border-emerald-400/30 hidden sm:flex z-20">
                <Truck className="w-5 h-5 text-emerald-200" />
                <div>
                  <p>Cash on Delivery</p>
                  <p className="text-[10px] font-normal text-emerald-100">All Pakistan Cities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
