import { describe, it, expect } from 'vitest';
import { calculatePrintPrice } from '../utils/priceCalculator';
import { PrintJobConfig } from '../types';
import { FREE_DELIVERY_THRESHOLD } from '../config/cities';

describe('Price Calculator Engine', () => {
  const baseConfig: PrintJobConfig = {
    paperSize: 'a4',
    colorMode: 'bw',
    paperGsm: '75gsm_standard',
    printSides: 'single',
    bindingType: 'none',
    lamination: 'none',
    copies: 1,
    urgentOrder: false,
  };

  it('calculates single-sided B&W print correctly', () => {
    const pageCount = 10;
    const result = calculatePrintPrice({
      pageCount,
      config: baseConfig,
      cityDeliveryFee: 200,
    });

    expect(result.totalPages).toBe(10);
    expect(result.sheetsNeeded).toBe(10);
    expect(result.copies).toBe(1);
    // 10 pages * 4.5 = 45 Rs
    expect(result.totalPrintCost).toBe(45);
    expect(result.totalBindingCost).toBe(0);
    expect(result.deliveryFee).toBe(200);
    expect(result.grandTotal).toBe(245);
  });

  it('calculates double-sided duplex print sheets and discounts', () => {
    const pageCount = 10;
    const config: PrintJobConfig = {
      ...baseConfig,
      printSides: 'double',
    };

    const result = calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: 200,
    });

    expect(result.sheetsNeeded).toBe(5); // 10 / 2 = 5 sheets
    // Base amount = 10 * 4.5 * 0.95 = 42.75 -> Math.round is 43
    expect(result.printCostPerCopy).toBe(43);
  });

  it('calculates color mode correctly', () => {
    const pageCount = 10;
    const config: PrintJobConfig = {
      ...baseConfig,
      colorMode: 'color',
    };

    const result = calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: 200,
    });

    // 10 pages * 18 Rs = 180 Rs
    expect(result.totalPrintCost).toBe(180);
  });

  it('calculates custom mixed color pages correctly', () => {
    const pageCount = 20;
    const config: PrintJobConfig = {
      ...baseConfig,
      colorMode: 'custom_color',
      customColorPagesCount: 4, // 4 color, 16 B&W
    };

    const result = calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: 200,
    });

    // 16 B&W * 4.5 = 72
    // 4 Color * 18 = 72
    // Total = 144
    expect(result.totalPrintCost).toBe(144);
  });

  it('applies spiral binding cost', () => {
    const pageCount = 20;
    const config: PrintJobConfig = {
      ...baseConfig,
      bindingType: 'spiral', // 120 Rs
    };

    const result = calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: 200,
    });

    expect(result.bindingCostPerCopy).toBe(120);
    expect(result.totalBindingCost).toBe(120);
  });

  it('applies hardcover thesis binding cost', () => {
    const pageCount = 100;
    const config: PrintJobConfig = {
      ...baseConfig,
      bindingType: 'hardcover_thesis', // 750 Rs
    };

    const result = calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: 200,
    });

    expect(result.bindingCostPerCopy).toBe(750);
    expect(result.totalBindingCost).toBe(750);
  });

  it('applies bulk discounts for 5 copies (10% off) and 10 copies (15% off)', () => {
    const pageCount = 20;
    const config5Copies: PrintJobConfig = {
      ...baseConfig,
      copies: 5,
    };

    const result5 = calculatePrintPrice({
      pageCount,
      config: config5Copies,
      cityDeliveryFee: 200,
    });

    expect(result5.discountPercent).toBe(10);
    expect(result5.discountAmount).toBeGreaterThan(0);

    const config10Copies: PrintJobConfig = {
      ...baseConfig,
      copies: 10,
    };

    const result10 = calculatePrintPrice({
      pageCount,
      config: config10Copies,
      cityDeliveryFee: 200,
    });

    expect(result10.discountPercent).toBe(15);
  });

  it('applies free delivery when subtotal reaches threshold', () => {
    const pageCount = 1000; // Large order
    const config: PrintJobConfig = {
      ...baseConfig,
      colorMode: 'color',
    };

    const result = calculatePrintPrice({
      pageCount,
      config,
      cityDeliveryFee: 250,
    });

    expect(result.subtotal).toBeGreaterThanOrEqual(FREE_DELIVERY_THRESHOLD);
    expect(result.deliveryFee).toBe(0);
  });
});
