import React from 'react';
import { Printer, Phone, Mail, MapPin, ShieldCheck, Truck, Clock, Heart } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppLink({});

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Props Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base">Nationwide Pakistan Delivery</h4>
              <p className="text-slate-400 text-sm mt-1">
                Dispatched via TCS, Leopards & Trax Courier with real-time tracking to your doorstep.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base">Confidential & Private</h4>
              <p className="text-slate-400 text-sm mt-1">
                Your PDF files are encrypted and automatically deleted from our production servers after printing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base">Fast 24-Hour Turnaround</h4>
              <p className="text-slate-400 text-sm mt-1">
                Urgent orders printed within hours. Overnight thesis hardcover binding available.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
                <Printer className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  PrintOS
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-emerald-900 text-emerald-300 rounded border border-emerald-700">
                    Pakistan
                  </span>
                </span>
                <span className="text-xs text-slate-400 block">Modern Printing & Personalized Stationery</span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Pakistan’s premier high-definition printing platform. We combine industrial German production presses with instant web quoting, empowering students, professionals, and enterprises.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                Production Hub: Gulberg III, Lahore & Blue Area, Islamabad
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                Helpline / WhatsApp: +92 300 1234567
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                Orders: orders@printos.pk
              </p>
            </div>
          </div>

          {/* Column 2: Printing Services */}
          <div>
            <h5 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Print Services</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#calculator" className="hover:text-emerald-400 transition-colors">PDF Document Printing</a></li>
              <li><a href="#thesis" className="hover:text-emerald-400 transition-colors">HEC Thesis Hardcover</a></li>
              <li><a href="#calculator" className="hover:text-emerald-400 transition-colors">Spiral & Wire-O Binding</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Past Papers & Coursepacks</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Corporate Letterheads</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Architectural A3 Blueprints</a></li>
            </ul>
          </div>

          {/* Column 3: Custom Products */}
          <div>
            <h5 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Personalized</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Custom Photo Notebooks</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Executive Business Cards</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Die-Cut Vinyl Stickers</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Flyers & Tri-Fold Brochures</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Wall Calendars & Planners</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">Custom Book Printing</a></li>
            </ul>
          </div>

          {/* Column 4: Payment & Trust */}
          <div>
            <h5 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Payment Methods</h5>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700/60">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Cash on Delivery (COD)</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700/60">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                <span>EasyPaisa & JazzCash</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700/60">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                <span>Raast Instant Pay & IBFT</span>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center py-2 px-3 bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30 rounded-lg border border-emerald-500/30 transition-colors font-medium"
              >
                Need Quote? WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} PrintOS Pakistan. All rights reserved. Built for creators, universities & enterprises.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>in Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
