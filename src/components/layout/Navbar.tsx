import React, { useState } from 'react';
import { MessageCircle, Menu, X, Sparkles, BookOpen, Compass, Search } from 'lucide-react';
import { GPRESS_BRAND } from '../../config/brand';
import { buildWhatsAppLink } from '../../utils/whatsapp';

interface NavbarProps {
  onOpenCalculator: () => void;
  onOpenTracking: () => void;
  onOpenAdmin: () => void;
  onOpenCustomRequest: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCalculator,
  onOpenTracking,
  onOpenAdmin,
  onOpenCustomRequest,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappInquiryUrl = buildWhatsAppLink({});

  const navLinks = [
    { name: 'Shop by Inspiration', href: '#inspiration' },
    { name: 'All Products', href: '#products' },
    { name: 'Instant PDF Calculator', href: '#calculator', onClick: onOpenCalculator },
    { name: 'For Students', href: '#students' },
    { name: 'Custom Books & Journals', href: '#journals' },
    { name: 'Wall Art', href: '#wall-art' },
    { name: 'Custom Requests', href: '#custom-requests', onClick: onOpenCustomRequest },
    { name: 'Track Order', href: '#track', onClick: onOpenTracking },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ivory-50/95 backdrop-blur-md border-b border-sage-200/80 transition-all shadow-soft">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-sage-700 via-charcoal-900 to-lavender-900 text-ivory-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-sage-500/30 text-sage-100 border border-sage-400/30">
              🌿 Studio Craft
            </span>
            <span className="hidden sm:inline text-ivory-200">
              {GPRESS_BRAND.fullName} — Artisan printing, custom binding & personalized journals in Pakistan.
            </span>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <button
              onClick={onOpenTracking}
              className="hover:text-white underline font-medium text-sage-200"
            >
              Track Order
            </button>
            <button
              onClick={onOpenAdmin}
              className="text-[11px] text-lavender-200 hover:text-white font-medium px-2 py-0.5 rounded bg-white/10"
            >
              Studio Staff
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          {/* Brand Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sage-600 to-charcoal-800 flex items-center justify-center text-ivory-50 shadow-md group-hover:scale-105 transition-transform border border-sage-300/40">
                <span className="font-serif font-bold text-lg tracking-wider">G</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tight text-charcoal-900 flex items-center gap-1.5">
                  {GPRESS_BRAND.name}
                  <span className="text-[10px] font-sans font-semibold tracking-wider uppercase px-1.5 py-0.2 rounded bg-sage-100 text-sage-800 border border-sage-200">
                    Press
                  </span>
                </span>
                <span className="text-[10px] text-charcoal-500 font-sans tracking-wide">
                  {GPRESS_BRAND.tagline}
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.slice(0, 7).map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={link.onClick}
                className="px-3 py-2 text-xs font-semibold text-charcoal-700 hover:text-sage-800 hover:bg-sage-100/60 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* WhatsApp Contact */}
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-sage-800 bg-sage-100/80 hover:bg-sage-200/80 border border-sage-300/60 rounded-xl transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 text-sage-700" />
              <span>Studio Chat</span>
            </a>

            {/* Instant Calculator CTA */}
            <button
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-sage-700 via-charcoal-800 to-charcoal-900 hover:from-sage-800 hover:to-black rounded-xl shadow-soft hover:shadow-float transition-all active:scale-95"
            >
              <Compass className="w-3.5 h-3.5 text-peach-300" />
              <span>PDF Calculator</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center xl:hidden gap-2">
            <button
              onClick={onOpenTracking}
              className="p-2 text-xs font-semibold text-charcoal-700 bg-sage-100 rounded-lg sm:hidden"
            >
              Track
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-charcoal-700 hover:bg-sage-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-charcoal-800" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-sage-200 bg-ivory-50 px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (link.onClick) link.onClick();
                }}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-charcoal-800 hover:bg-sage-100 hover:text-sage-900"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-sage-200/60 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full py-3 px-4 rounded-xl text-white font-bold text-xs bg-sage-700 shadow-sm"
            >
              Instant PDF Price Calculator
            </button>
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sage-900 font-semibold text-xs bg-sage-100 border border-sage-300"
            >
              <MessageCircle className="w-4 h-4 text-sage-700" />
              WhatsApp Studio Helpline
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
