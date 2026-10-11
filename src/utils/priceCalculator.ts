import { PrintJobConfig, PricingRates, PriceBreakdown } from '../types';
import { DEFAULT_PRICING_RATES } from '../config/pricing';
import { FREE_DELIVERY_THRESHOLD } from '../config/cities';

export interface CalculatePriceParams {
  pageCount: number;
  config: PrintJobConfig;
  rates?: PricingRates;
  cityDeliveryFee?: number;
}

/**
 * Pure calculation engine for live printing pricing.
 */
export function calculatePrintPrice({
  pageCount,
  config,
  rates = DEFAULT_PRICING_RATES,
  cityDeliveryFee = 200,
}: CalculatePriceParams): PriceBreakdown {
  const safePages = Math.max(1, pageCount || 1);
  const safeCopies = Math.max(1, config.copies || 1);

  // Sheets calculation
  const sheetsNeeded = config.printSides === 'double' ? Math.ceil(safePages / 2) : safePages;

  // Base print rate per side
  let basePrintAmount = 0;
  if (config.colorMode === 'custom_color' && config.customColorPagesCount !== undefined) {
    const colorPages = Math.min(safePages, Math.max(0, config.customColorPagesCount));
    const bwPages = safePages - colorPages;
    basePrintAmount = (bwPages * rates.basePageRate.bw) + (colorPages * rates.basePageRate.color);
  } else if (config.colorMode === 'color') {
    basePrintAmount = safePages * rates.basePageRate.color;
  } else {
    basePrintAmount = safePages * rates.basePageRate.bw;
  }

  // Double-sided discount adjustment
  if (config.printSides === 'double') {
    basePrintAmount *= rates.doubleSidedDiscountMultiplier;
  }

  // Paper GSM surcharge per physical sheet
  const gsmPerSheet = rates.gsmSurcharge[config.paperGsm] || 0;
  const paperStockCost = sheetsNeeded * gsmPerSheet;

  // Paper size multiplier (e.g. A3 is 2.1x, A5 is 0.65x)
  const sizeMultiplier = rates.paperSizeMultiplier[config.paperSize] || 1.0;

  const printCostPerCopy = Math.round((basePrintAmount + paperStockCost) * sizeMultiplier);
  const totalPrintCost = printCostPerCopy * safeCopies;

  // Binding cost
  const bindingItem = rates.bindingRates[config.bindingType];
  const bindingCostPerCopy = bindingItem ? bindingItem.basePrice : 0;
  const totalBindingCost = bindingCostPerCopy * safeCopies;

  // Lamination cost
  const laminationItem = rates.laminationRates[config.lamination];
  const laminationCostPerCopy = laminationItem ? laminationItem.pricePerCover : 0;
  const totalLaminationCost = laminationCostPerCopy * safeCopies;

  // Raw subtotal
  const rawSubtotal = totalPrintCost + totalBindingCost + totalLaminationCost;

  // Bulk discount
  let discountPercent = 0;
  for (const tier of rates.bulkDiscounts) {
    if (safeCopies >= tier.minCopies) {
      discountPercent = tier.discountPercent;
      break;
    }
  }

  const discountAmount = Math.round(rawSubtotal * (discountPercent / 100));
  const subtotalAfterDiscount = rawSubtotal - discountAmount;

  // Urgent fee
  const urgentFee = config.urgentOrder
    ? Math.round(subtotalAfterDiscount * (rates.urgentSurchargePercent / 100))
    : 0;

  // Delivery fee calculation (Free above threshold)
  const isFreeDelivery = subtotalAfterDiscount >= FREE_DELIVERY_THRESHOLD;
  const finalDeliveryFee = isFreeDelivery ? 0 : cityDeliveryFee;

  const grandTotal = subtotalAfterDiscount + urgentFee + finalDeliveryFee;

  return {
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
    grandTotal,
  };
}
