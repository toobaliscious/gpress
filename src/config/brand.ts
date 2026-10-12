export interface BrandConfig {
  name: string;
  fullName: string;
  tagline: string;
  whatsappNumber: string;
  supportEmail: string;
  city: string;
  country: string;
  currency: string;
  established: string;
  aboutText: string;
}

const envWhatsAppData = import.meta.env.VITE_SUPPORT_WHATSAPP || '+923001234567';
const envEmailData = import.meta.env.VITE_SUPPORT_EMAIL || 'support@ghazipress.pk';

export const GPRESS_BRAND: BrandConfig = {
  name: 'GPress',
  fullName: 'Ghazi Press',
  tagline: 'Your Ideas, Made Real.',
  whatsappNumber: envWhatsAppData,
  supportEmail: envEmailData,
  city: 'Lahore',
  country: 'Pakistan',
  currency: 'PKR',
  established: '2026',
  aboutText: 'A modern, creative print studio dedicated to students, writers, independent artists, and boutique brands. Combining artisan craft with transparent digital ordering.',
};

/**
 * Allows dynamic runtime override of the owner WhatsApp number in application settings
 */
export function getActiveWhatsAppNumber(): string {
  try {
    const saved = localStorage.getItem('gpress_custom_whatsapp');
    if (saved && saved.trim().length > 7) {
      return saved.trim();
    }
  } catch {
    // fallback
  }
  return GPRESS_BRAND.whatsappNumber;
}

export function saveActiveWhatsAppNumber(num: string): void {
  try {
    localStorage.setItem('gpress_custom_whatsapp', num.trim());
  } catch {
    // fallback
  }
}
