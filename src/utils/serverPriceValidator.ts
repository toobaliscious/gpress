import { PrintJobConfig, PriceBreakdown } from '../types';
import { DEFAULT_PRICING_RATES } from '../config/pricing';
import { PAKISTAN_CITIES, FREE_DELIVERY_THRESHOLD } from '../config/cities';

export interface ServerValidationResult {
  isValid: boolean;
  tamperedFields: string[];
  validatedPricing: PriceBreakdown;
  cityDeliveryFee: number;
}

/**
 * Trusted validation routine that recalculates and guarantees price integrity.
 * Never trusts prices submitted by client requests.
 */
export function validateOrderPricing(
  pageCount: number,
  config: PrintJobConfig,
  cityName: string,
  clientReportedGrandTotal?: number
): ServerValidationResult {
  const safePages = Math.max(1, pageCount || 1);
  const safeCopies = Math.max(1, config.copies || 1);

  // Find verified city delivery fee
  const matchedCity = PAKISTAN_CITIES.find(
    (c) => c.name.toLowerCase() === (cityName || '').toLowerCase()
  ) || PAKISTAN_CITIES[0];
  const cityDeliveryFee = matchedCity.standardFee;

  // Recalculate sheets needed
  const sheetsNeeded = config.printSides === 'double' ? Math.ceil(safePages / 2) : safePages;

  // Base print rate
  let basePrintAmount = 0;
  if (config.colorMode === 'custom_color' && config.customColorPagesCount !== undefined) {
    const colorPages = Math.min(safePages, Math.max(0, config.customColorPagesCount));
    const bwPages = safePages - colorPages;
    basePrintAmount = (bwPages * DEFAULT_PRICING_RATES.basePageRate.bw) + (colorPages * DEFAULT_PRICING_RATES.basePageRate.color);
  } else if (config.colorMode === 'color') {
    basePrintAmount = safePages * DEFAULT_PRICING_RATES.basePageRate.color;
  } else {
    basePrintAmount = safePages * DEFAULT_PRICING_RATES.basePageRate.bw;
  }

  // Duplex adjustment
  if (config.printSides === 'double') {
    basePrintAmount *= DEFAULT_PRICING_RATES.doubleSidedDiscountMultiplier;
  }

  // GSM paper stock surcharge
  const gsmPerSheet = DEFAULT_PRICING_RATES.gsmSurcharge[config.paperGsm] || 0;
  const paperStockCost = sheetsNeeded * gsmPerSheet;

  // Paper size multiplier
  const sizeMultiplier = DEFAULT_PRICING_RATES.paperSizeMultiplier[config.paperSize] || 1.0;

  const printCostPerCopy = Math.round((basePrintAmount + paperStockCost) * sizeMultiplier);
  const totalPrintCost = printCostPerCopy * safeCopies;

  // Binding cost
  const bindingItem = DEFAULT_PRICING_RATES.bindingRates[config.bindingType];
  const bindingCostPerCopy = bindingItem ? bindingItem.basePrice : 0;
  const totalBindingCost = bindingCostPerCopy * safeCopies;

  // Lamination cost
  const laminationItem = DEFAULT_PRICING_RATES.laminationRates[config.lamination];
  const laminationCostPerCopy = laminationItem ? laminationItem.pricePerCover : 0;
  const totalLaminationCost = laminationCostPerCopy * safeCopies;

  const rawSubtotal = totalPrintCost + totalBindingCost + totalLaminationCost;

  // Bulk discount
  let discountPercent = 0;
  for (const tier of DEFAULT_PRICING_RATES.bulkDiscounts) {
    if (safeCopies >= tier.minCopies) {
      discountPercent = tier.discountPercent;
      break;
    }
  }

  const discountAmount = Math.round(rawSubtotal * (discountPercent / 100));
  const subtotalAfterDiscount = rawSubtotal - discountAmount;

  const urgentFee = config.urgentOrder
    ? Math.round(subtotalAfterDiscount * (DEFAULT_PRICING_RATES.urgentSurchargePercent / 100))
    : 0;

  const isFreeDelivery = subtotalAfterDiscount >= FREE_DELIVERY_THRESHOLD;
  const finalDeliveryFee = isFreeDelivery ? 0 : cityDeliveryFee;

  const validatedGrandTotal = subtotalAfterDiscount + urgentFee + finalDeliveryFee;

  const tamperedFields: string[] = [];
  if (clientReportedGrandTotal !== undefined && Math.abs(clientReportedGrandTotal - validatedGrandTotal) > 1) {
    tamperedFields.push(`grandTotal (client=${clientReportedGrandTotal}, server=${validatedGrandTotal})`);
  }

  const validatedPricing: PriceBreakdown = {
    totalPages: safePages,
    sheetsNeeded,
    copies: safeCopies,
    printCostPerCopy,
    totalPrintCost,
    bindingCostPerCopy,
    totalBindingCost,
    laminationCostPerCopy,
    totalLaminationCost,
    urgentFee,
    discountPercent,
    discountAmount,
    subtotal: subtotalAfterDiscount,
    deliveryFee: finalDeliveryFee,
    grandTotal: validatedGrandTotal,
  };

  return {
    isValid: tamperedFields.length === 0,
    tamperedFields,
    validatedPricing,
    cityDeliveryFee: finalDeliveryFee,
  };
}
