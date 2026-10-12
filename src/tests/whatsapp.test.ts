import { describe, it, expect } from 'vitest';
import { buildWhatsAppLink, buildWhatsAppCustomQuoteLink } from '../utils/whatsapp';

describe('WhatsApp Link Generator', () => {
  it('generates basic inquiry URL with GPress branding', () => {
    const url = buildWhatsAppLink({});
    expect(url).toContain('https://wa.me/');
    expect(url).toContain('text=');
    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('Ghazi Press');
  });

  it('includes order ID, page count, and grand total in WhatsApp text', () => {
    const url = buildWhatsAppLink({
      orderId: 'GP-123456',
      customerName: 'Ayesha Noor',
      city: 'Lahore',
      pdfInfo: {
        name: 'lecture_notes.pdf',
        pageCount: 30,
        size: 1024,
      },
      pricing: {
        totalPages: 30,
        sheetsNeeded: 15,
        copies: 1,
        printCostPerCopy: 150,
        totalPrintCost: 150,
        bindingCostPerCopy: 120,
        totalBindingCost: 120,
        laminationCostPerCopy: 0,
        totalLaminationCost: 0,
        urgentFee: 0,
        discountPercent: 0,
        discountAmount: 0,
        subtotal: 270,
        deliveryFee: 180,
        grandTotal: 450,
      },
    });

    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('#GP-123456');
    expect(decoded).toContain('Ayesha Noor');
    expect(decoded).toContain('Lahore');
    expect(decoded).toContain('30 pages');
    expect(decoded).toContain('450');
  });

  it('generates rich custom quote request WhatsApp text', () => {
    const url = buildWhatsAppCustomQuoteLink({
      id: 'QUOTE-1',
      fullName: 'Hamza Khan',
      phone: '03211234567',
      email: 'hamza@example.com',
      productType: 'Hardcover Poetry Book',
      quantity: '25 copies',
      description: 'Matte ivory paper with gold embossed spine',
      createdAt: new Date().toISOString(),
      status: 'new',
    });

    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('CUSTOM CREATIVE REQUEST');
    expect(decoded).toContain('Hamza Khan');
    expect(decoded).toContain('Hardcover Poetry Book');
    expect(decoded).toContain('25 copies');
  });
});
