import { describe, it, expect } from 'vitest';
import { evaluateOrderFileRetention, createRetentionAuditRecord } from '../utils/fileRetentionPolicy';
import { CustomerOrderData } from '../types';

describe('File Retention Policy Engine', () => {
  const baseOrder: CustomerOrderData = {
    orderId: 'GP-901234',
    trackingToken: 'tk_test123',
    fullName: 'Test Customer',
    phone: '03001234567',
    email: 'test@example.com',
    city: 'Lahore',
    deliveryAddress: 'Main Blvd',
    paymentMethod: 'easypaisa',
    paymentStatus: 'verified',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'delivered',
    fulfillmentType: 'in_house',
    pdfInfo: {
      name: 'Confidential_Document.pdf',
      pageCount: 40,
      size: 2048500,
      storagePath: 'orders/GP-901234/secure_random_uuid.pdf',
    },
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
      totalPages: 40,
      sheetsNeeded: 20,
      copies: 1,
      printCostPerCopy: 180,
      totalPrintCost: 180,
      bindingCostPerCopy: 120,
      totalBindingCost: 120,
      laminationCostPerCopy: 0,
      totalLaminationCost: 0,
      urgentFee: 0,
      discountPercent: 0,
      discountAmount: 0,
      subtotal: 300,
      deliveryFee: 180,
      grandTotal: 480,
    },
  };

  it('identifies delivered order older than 7 days as eligible for retention purge', () => {
    const candidate = evaluateOrderFileRetention(baseOrder);
    expect(candidate).not.toBeNull();
    expect(candidate?.reason).toBe('7_days_post_delivery_retention');
    expect(candidate?.isEligibleNow).toBe(true);
    expect(candidate?.storagePath).toBe('orders/GP-901234/secure_random_uuid.pdf');
  });

  it('keeps files for orders delivered recently (less than 7 days ago)', () => {
    const recentOrder: CustomerOrderData = {
      ...baseOrder,
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    };

    const candidate = evaluateOrderFileRetention(recentOrder);
    expect(candidate).not.toBeNull();
    expect(candidate?.isEligibleNow).toBe(false); // Retention buffer still active
  });

  it('creates an audit record preserving accounting details without keeping file bytes', () => {
    const candidate = evaluateOrderFileRetention(baseOrder)!;
    const auditRecord = createRetentionAuditRecord(candidate);

    expect(auditRecord.orderId).toBe(baseOrder.orderId);
    expect(auditRecord.fileName).toBe('Confidential_Document.pdf');
    expect(auditRecord.deletionReason).toBe('7_days_post_delivery_retention');
    expect(auditRecord.accountingRecordPreserved).toBe(true);
  });
});
