import { describe, it, expect } from 'vitest';
import { prepareOrderNotification } from '../utils/notificationService';
import { CustomerOrderData } from '../types';

describe('Notification Service', () => {
  const sampleOrder: CustomerOrderData = {
    orderId: 'GP-554433',
    trackingToken: 'tk_notif_test',
    fullName: 'Sara Ahmed',
    phone: '03001234567',
    email: 'sara@example.com',
    city: 'Lahore',
    deliveryAddress: 'Gulberg 3',
    paymentMethod: 'easypaisa',
    paymentStatus: 'verified',
    receiptNumber: 'REC-2026-9999',
    invoiceNumber: 'INV-2026-8888',
    createdAt: new Date().toISOString(),
    status: 'in_production',
    fulfillmentType: 'in_house',
    config: {
      paperSize: 'a4',
      colorMode: 'bw',
      paperGsm: '80gsm_premium',
      printSides: 'double',
      bindingType: 'spiral',
      lamination: 'none',
      copies: 1,
    },
    pricing: {
      totalPages: 10,
      sheetsNeeded: 5,
      copies: 1,
      printCostPerCopy: 45,
      totalPrintCost: 45,
      bindingCostPerCopy: 120,
      totalBindingCost: 120,
      laminationCostPerCopy: 0,
      totalLaminationCost: 0,
      urgentFee: 0,
      discountPercent: 0,
      discountAmount: 0,
      subtotal: 165,
      deliveryFee: 180,
      grandTotal: 345,
    },
  };

  it('generates order_placed notification with customer name and order ID', () => {
    const notif = prepareOrderNotification('order_placed', sampleOrder);
    expect(notif.subject).toContain('GP-554433');
    expect(notif.bodyText).toContain('Sara Ahmed');
    expect(notif.recipientEmail).toBe('sara@example.com');
  });

  it('generates payment_verified notification with official receipt number', () => {
    const notif = prepareOrderNotification('payment_verified', sampleOrder);
    expect(notif.subject).toContain('REC-2026-9999');
    expect(notif.bodyText).toContain('verified by our studio accountant');
  });

  it('generates order_dispatched notification with destination city', () => {
    const notif = prepareOrderNotification('order_dispatched', sampleOrder);
    expect(notif.bodyText).toContain('Lahore');
    expect(notif.bodyText).toContain('Gulberg 3');
  });
});
