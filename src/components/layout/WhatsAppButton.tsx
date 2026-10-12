import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp';
import { GPRESS_BRAND } from '../../config/brand';

export const WhatsAppFloatingButton: React.FC = () => {
  const whatsappUrl = buildWhatsAppLink({});

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      <div className="hidden md:flex mr-3 bg-white text-charcoal-800 text-xs font-semibold py-2 px-3 rounded-xl shadow-soft border border-sage-200/90 items-center gap-1.5 transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0">
        <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse"></span>
        Chat with {GPRESS_BRAND.name} Studio
      </div>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contact ${GPRESS_BRAND.fullName} on WhatsApp`}
        className="w-13 h-13 sm:w-14 sm:h-14 bg-gradient-to-tr from-sage-700 to-sage-600 hover:from-sage-800 hover:to-sage-700 text-white rounded-2xl flex items-center justify-center shadow-float hover:scale-105 active:scale-95 transition-all duration-200 border border-sage-400/30"
      >
        <MessageCircle className="w-6 h-6 fill-white stroke-none" />
      </a>
    </div>
  );
};
