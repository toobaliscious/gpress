import { describe, it, expect } from 'vitest';
import { validateOrderPricing } from '../utils/serverPriceValidator';
import { PrintJobConfig } from '../types';

describe('Server Price Validator', () => {
  const sampleConfig: PrintJobConfig = {
    paperSize: 'a4',
    colorMode: 'bw',
    paperGsm: '75gsm_standard',
    printSides: 'single',
    bindingType: 'none',
    lamination: 'none',
    copies: 1,
  };

  it('validates legitimate price calculations without tampering', () => {
    // 10 pages * 4.5 = 45 Rs + 180 (Lahore delivery) = 225 Rs
    const result = validateOrderPricing(10, sampleConfig, 'Lahore', 225);
    expect(result.isValid).toBe(true);
    expect(result.tamperedFields).toHaveLength(0);
    expect(result.validatedPricing.grandTotal).toBe(225);
  });

  it('detects and flags tampered client prices', () => {
    // Client attempts to spoof grand total to 10 Rs
    const result = validateOrderPricing(10, sampleConfig, 'Lahore', 10);
    expect(result.isValid).toBe(false);
    expect(result.tamperedFields.length).toBeGreaterThan(0);
    // Server overrides with authentic verified price
    expect(result.validatedPricing.grandTotal).toBe(225);
  });

  it('calculates duplex discounts and binding rates accurately', () => {
    const duplexConfig: PrintJobConfig = {
      ...sampleConfig,
      printSides: 'double',
      bindingType: 'spiral', // 120 Rs
    };

    const result = validateOrderPricing(20, duplexConfig, 'Lahore');
    expect(result.validatedPricing.sheetsNeeded).toBe(10);
    expect(result.validatedPricing.totalBindingCost).toBe(120);
    expect(result.validatedPricing.grandTotal).toBeGreaterThan(0);
  });
});
