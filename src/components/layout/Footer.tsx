import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Heart, Sparkles, BookOpen } from 'lucide-react';
import { GPRESS_BRAND } from '../../config/brand';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface FooterProps {
  onOpenTracking?: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTracking, onOpenAdmin }) => {
  const whatsappUrl = buildWhatsAppLink({});

  return (
    <footer className="bg-charcoal-900 text-charcoal-300 pt-16 pb-12 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Props Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-charcoal-800">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sage-500/10 border border-sage-500/20 flex items-center justify-center text-sage-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-serif font-semibold text-base">Warm Ivory & Fine Paper</h4>
              <p className="text-charcoal-400 text-xs mt-1 leading-relaxed">
                Curated tactile stocks from crisp Double-A bond to 300 GSM art card and cream book papers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-lavender-500/10 border border-lavender-500/20 flex items-center justify-center text-lavender-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-serif font-semibold text-base">Private & Confidential</h4>
              <p className="text-charcoal-400 text-xs mt-1 leading-relaxed">
                Academic papers, manuscripts, and artwork stored with non-guessable paths and purged post-delivery.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-peach-500/10 border border-peach-500/20 flex items-center justify-center text-peach-400 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-serif font-semibold text-base">Artisan & Short-Run Friendly</h4>
              <p className="text-charcoal-400 text-xs mt-1 leading-relaxed">
                Single-copy revision packs to limited poetry runs. Welcoming students and independent makers.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sage-600 to-charcoal-700 flex items-center justify-center text-white shadow-md border border-sage-400/40">
                <span className="font-serif font-bold text-lg">G</span>
              </div>
              <div>
                <span className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  {GPRESS_BRAND.name}
                  <span className="text-[10px] font-sans font-semibold px-2 py-0.5 bg-sage-900 text-sage-300 rounded border border-sage-700">
                    Studio
                  </span>
                </span>
                <span className="text-xs text-charcoal-400 block font-sans">
                  {GPRESS_BRAND.fullName} — {GPRESS_BRAND.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-charcoal-400 leading-relaxed max-w-sm">
              {GPRESS_BRAND.aboutText}
            </p>

            <div className="pt-2 text-xs text-charcoal-400 space-y-1.5">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sage-400 shrink-0" />
                Studio: {GPRESS_BRAND.city}, {GPRESS_BRAND.country}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sage-400 shrink-0" />
                WhatsApp Helpline: {GPRESS_BRAND.whatsappNumber}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sage-400 shrink-0" />
                Contact: {GPRESS_BRAND.supportEmail}
              </p>
            </div>
          </div>

          {/* Column 2: Creative Services */}
          <div>
            <h5 className="text-white font-serif font-semibold text-sm mb-4">Print Collections</h5>
            <ul className="space-y-2 text-xs text-charcoal-400">
              <li><a href="#calculator" className="hover:text-sage-300 transition-colors">PDF Document Printing</a></li>
              <li><a href="#students" className="hover:text-sage-300 transition-colors">Study Notes & Coursepacks</a></li>
              <li><a href="#journals" className="hover:text-sage-300 transition-colors">Custom Books & Poetry</a></li>
              <li><a href="#journals" className="hover:text-sage-300 transition-colors">Personalized Journals</a></li>
              <li><a href="#wall-art" className="hover:text-sage-300 transition-colors">Fine Art Posters & Prints</a></li>
              <li><a href="#wall-art" className="hover:text-sage-300 transition-colors">Framed Typography Quotes</a></li>
            </ul>
          </div>

          {/* Column 3: Small Brand & Identity */}
          <div>
            <h5 className="text-white font-serif font-semibold text-sm mb-4">Brand & Gifts</h5>
            <ul className="space-y-2 text-xs text-charcoal-400">
              <li><a href="#business" className="hover:text-sage-300 transition-colors">Minimalist Business Cards</a></li>
              <li><a href="#business" className="hover:text-sage-300 transition-colors">Custom Die-Cut Stickers</a></li>
              <li><a href="#business" className="hover:text-sage-300 transition-colors">Thank-You Packaging Cards</a></li>
              <li><a href="#gifts" className="hover:text-sage-300 transition-colors">Personalized Keepsake Bundles</a></li>
              <li><a href="#gifts" className="hover:text-sage-300 transition-colors">Greeting Cards & Invitations</a></li>
              <li><a href="#custom-requests" className="hover:text-sage-300 transition-colors">Custom Studio Requests</a></li>
            </ul>
          </div>

          {/* Column 4: Customer Care & Portal */}
          <div>
            <h5 className="text-white font-serif font-semibold text-sm mb-4">Order Care</h5>
            <div className="space-y-2 text-xs text-charcoal-400">
              {onOpenTracking && (
                <button
                  type="button"
                  onClick={onOpenTracking}
                  className="w-full text-left py-2 px-3 bg-charcoal-800/80 hover:bg-charcoal-800 text-charcoal-200 rounded-xl border border-charcoal-700/60 transition-colors"
                >
                  🔍 Track Your Order
                </button>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-2 px-3 bg-sage-800/60 hover:bg-sage-800 text-sage-200 rounded-xl border border-sage-700/60 transition-colors font-medium"
              >
                Chat with Studio Maker
              </a>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="w-full text-left py-1.5 px-3 text-[11px] text-charcoal-500 hover:text-charcoal-300 transition-colors"
                >
                  Studio Admin Login
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-500 gap-4">
          <p>© {new Date().getFullYear()} {GPRESS_BRAND.fullName} ({GPRESS_BRAND.name}). All rights reserved. Artisan printing in Pakistan.</p>
          <div className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-peach-500 fill-peach-500 inline" />
            <span>for students & creators</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
