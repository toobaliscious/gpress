import { describe, it, expect } from 'vitest';
import { buildWhatsAppLink } from '../utils/whatsapp';

describe('WhatsApp Link Generator', () => {
  it('generates basic inquiry URL when no order provided', () => {
    const url = buildWhatsAppLink({});
    expect(url).toContain('https://wa.me/923001234567');
    expect(url).toContain('text=');
  });

  it('includes order ID, page count, and grand total in WhatsApp text', () => {
    const url = buildWhatsAppLink({
      orderId: 'POS-123456',
      customerName: 'Muhammad Hamza',
      city: 'Lahore',
      pdfInfo: {
        name: 'test_document.pdf',
        pageCount: 45,
        size: 1024,
      },
      pricing: {
        totalPages: 45,
        sheetsNeeded: 23,
        copies: 1,
        printCostPerCopy: 200,
        totalPrintCost: 200,
        bindingCostPerCopy: 120,
        totalBindingCost: 120,
        laminationCostPerCopy: 0,
        totalLaminationCost: 0,
        urgentFee: 0,
        discountPercent: 0,
        discountAmount: 0,
        subtotal: 320,
        deliveryFee: 180,
        grandTotal: 500,
      },
    });

    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('#POS-123456');
    expect(decoded).toContain('Muhammad Hamza');
    expect(decoded).toContain('Lahore');
    expect(decoded).toContain('45 pages');
    expect(decoded).toContain('500');
  });
});
