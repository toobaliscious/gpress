import { describe, it, expect, beforeEach } from 'vitest';
import { OrderService } from '../services/orderService';
import { PrintJobConfig } from '../types';

describe('OrderService', () => {
  beforeEach(() => {
    OrderService._resetStore();
  });

  const sampleConfig: PrintJobConfig = {
    paperSize: 'a4',
    colorMode: 'bw',
    paperGsm: '80gsm_premium',
    printSides: 'double',
    bindingType: 'spiral',
    lamination: 'none',
    copies: 2,
  };

  it('creates persistent order with GP- format and tracking token', async () => {
    const order = await OrderService.createOrder({
      fullName: 'Zainab Bibi',
      phone: '03001234567',
      email: 'zainab@example.com',
      city: 'Lahore',
      deliveryAddress: 'Model Town, Block C',
      paymentMethod: 'easypaisa',
      config: sampleConfig,
    });

    expect(order.orderId).toMatch(/^GP-\d+$/);
    expect(order.trackingToken).toMatch(/^tk_/);
    expect(order.fullName).toBe('Zainab Bibi');
    expect(order.status).toBe('order_received');
    expect(order.paymentStatus).toBe('pending');
    expect(order.invoiceNumber).toMatch(/^INV-2026-\d+$/);
    expect(order.receiptNumber).toBeUndefined(); // Cannot have receipt before payment verification!
  });

  it('allows secure order tracking lookup via orderId and phone', async () => {
    const created = await OrderService.createOrder({
      fullName: 'Usman Ghazi',
      phone: '03219876543',
      email: 'usman@example.com',
      city: 'Islamabad',
      deliveryAddress: 'F-8/3',
      paymentMethod: 'bank_transfer',
      config: sampleConfig,
    });

    // Lookup with correct phone
    const tracked = await OrderService.getOrderByTracking(created.orderId, '03219876543');
    expect(tracked).not.toBeNull();
    expect(tracked?.orderId).toBe(created.orderId);

    // Lookup with invalid phone should fail (privacy protection)
    const unauthorized = await OrderService.getOrderByTracking(created.orderId, '03000000000');
    expect(unauthorized).toBeNull();
  });

  it('handles payment proof submission and admin verification lifecycle', async () => {
    const order = await OrderService.createOrder({
      fullName: 'Tariq Mehmood',
      phone: '03334445555',
      email: 'tariq@example.com',
      city: 'Karachi',
      deliveryAddress: 'Clifton Block 2',
      paymentMethod: 'jazzcash',
      config: sampleConfig,
    });

    // Customer submits proof reference
    const submitted = await OrderService.submitPaymentProof(order.orderId, 'TRX-99887766');
    expect(submitted?.status).toBe('payment_submitted');
    expect(submitted?.paymentStatus).toBe('submitted');
    expect(submitted?.paymentReference).toBe('TRX-99887766');
    expect(submitted?.receiptNumber).toBeUndefined();

    // Admin verifies payment
    const verified = await OrderService.verifyPayment(order.orderId, 'Ghazi Admin');
    expect(verified?.paymentStatus).toBe('verified');
    expect(verified?.status).toBe('payment_verified');
    expect(verified?.receiptNumber).toMatch(/^REC-2026-\d+$/);
  });

  it('records outsourced supplier details and margins', async () => {
    const order = await OrderService.createOrder({
      fullName: 'Society President',
      phone: '03451122334',
      email: 'society@lums.edu.pk',
      city: 'Lahore',
      deliveryAddress: 'LUMS Campus',
      paymentMethod: 'bank_transfer',
      config: sampleConfig,
    });

    const updated = await OrderService.recordOutsourcedSupplier(order.orderId, {
      supplierName: 'Artisan Bookbindery Lahore',
      supplierQuotePkr: 500,
      productionCostPkr: 450,
      deliveryExpensePkr: 150,
      fulfillmentStatus: 'in_production',
    });

    expect(updated?.fulfillmentType).toBe('outsourced');
    expect(updated?.outsourcing?.supplierName).toBe('Artisan Bookbindery Lahore');
    expect(updated?.outsourcing?.productionCostPkr).toBe(450);
  });

  it('exports orders to CSV format properly', async () => {
    await OrderService.createOrder({
      fullName: 'Ali Raza',
      phone: '03012223334',
      email: 'ali@example.com',
      city: 'Rawalpindi',
      deliveryAddress: 'Saddar',
      paymentMethod: 'cash',
      config: sampleConfig,
    });

    const csv = OrderService.exportOrdersToCSV();
    expect(csv).toContain('Order ID');
    expect(csv).toContain('Customer Name');
    expect(csv).toContain('Ali Raza');
    expect(csv).toContain('Rawalpindi');
  });
});
