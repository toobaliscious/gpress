import { CustomerOrderData, PrintJobConfig, PriceBreakdown, PdfFileInfo, CustomQuoteRequest } from '../types';
import { DEFAULT_PRICING_RATES } from '../config/pricing';
import { formatPKR } from './formatters';
import { GPRESS_BRAND, getActiveWhatsAppNumber } from '../config/brand';

interface WhatsAppMessageParams {
  supportPhone?: string;
  orderId?: string;
  customerName?: string;
  customerPhone?: string;
  city?: string;
  address?: string;
  pdfInfo?: PdfFileInfo;
  config?: PrintJobConfig;
  pricing?: PriceBreakdown;
  paymentMethod?: string;
  specialInstructions?: string;
}

/**
 * Creates an encoded WhatsApp URL for immediate contact, custom quote, or order submission.
 */
export function buildWhatsAppLink(params: WhatsAppMessageParams): string {
  const activeNumber = params.supportPhone || getActiveWhatsAppNumber();
  const phone = activeNumber.replace(/\D/g, '');

  if (!params.orderId && !params.config) {
    // Generic inquiry message
    const greetingText = `Assalam-o-Alaikum ${GPRESS_BRAND.fullName} team! 🎨✨\nI'm exploring your website and would like to inquire about printing and personalized products.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(greetingText)}`;
  }

  const lines: string[] = [];
  lines.push(`📖 *NEW ORDER - ${GPRESS_BRAND.fullName.toUpperCase()} (${GPRESS_BRAND.name})*`);
  lines.push(`_“${GPRESS_BRAND.tagline}”_`);
  if (params.orderId) {
    lines.push(`*Order Ref:* #${params.orderId}`);
  }
  lines.push(`────────────────────────`);

  if (params.customerName) {
    lines.push(`👤 *Customer:* ${params.customerName}`);
    if (params.customerPhone) lines.push(`📞 *Phone:* ${params.customerPhone}`);
    if (params.city) lines.push(`📍 *City:* ${params.city}`);
    if (params.address) lines.push(`🏠 *Address:* ${params.address}`);
    lines.push(`────────────────────────`);
  }

  if (params.pdfInfo) {
    lines.push(`📄 *Document:* ${params.pdfInfo.name}`);
    lines.push(`📑 *Pages Detected:* ${params.pdfInfo.pageCount} pages`);
  }

  if (params.config) {
    const bindingName = DEFAULT_PRICING_RATES.bindingRates[params.config.bindingType]?.name || params.config.bindingType;
    const laminationName = DEFAULT_PRICING_RATES.laminationRates[params.config.lamination]?.name || params.config.lamination;
    
    lines.push(`⚙️ *Specifications:*`);
    lines.push(`• Paper: ${params.config.paperSize.toUpperCase()} (${params.config.paperGsm.replace('_', ' ')})`);
    lines.push(`• Output: ${params.config.colorMode === 'bw' ? 'Monochrome' : params.config.colorMode === 'color' ? 'Full Color' : 'Selected Pages Color'}`);
    lines.push(`• Print Sides: ${params.config.printSides === 'double' ? 'Double-Sided Duplex' : 'Single-Sided'}`);
    lines.push(`• Binding: ${bindingName}`);
    if (params.config.lamination !== 'none') {
      lines.push(`• Lamination: ${laminationName}`);
    }
    lines.push(`• Copies: *${params.config.copies}*`);
    if (params.config.urgentOrder) {
      lines.push(`⚡ *Priority:* Express Rush (+20%)`);
    }
  }

  if (params.pricing) {
    lines.push(`────────────────────────`);
    lines.push(`💰 *PRICING BREAKDOWN:*`);
    lines.push(`• Print Cost: ${formatPKR(params.pricing.totalPrintCost)}`);
    if (params.pricing.totalBindingCost > 0) {
      lines.push(`• Binding Cost: ${formatPKR(params.pricing.totalBindingCost)}`);
    }
    if (params.pricing.discountAmount > 0) {
      lines.push(`• Bulk Savings (${params.pricing.discountPercent}%): -${formatPKR(params.pricing.discountAmount)}`);
    }
    lines.push(`• Delivery: ${params.pricing.deliveryFee === 0 ? 'FREE' : formatPKR(params.pricing.deliveryFee)}`);
    lines.push(`💵 *TOTAL AMOUNT:* *${formatPKR(params.pricing.grandTotal)}*`);
  }

  if (params.paymentMethod) {
    const methodNames: Record<string, string> = {
      easypaisa: 'Easypaisa',
      jazzcash: 'JazzCash',
      bank_transfer: 'Bank Transfer (IBFT/Raast)',
      cash: 'Cash on Delivery (Local)',
    };
    lines.push(`💳 *Payment Method:* ${methodNames[params.paymentMethod] || params.paymentMethod}`);
  }

  if (params.specialInstructions) {
    lines.push(`📝 *Note:* ${params.specialInstructions}`);
  }

  lines.push(`────────────────────────`);
  lines.push(`Kindly verify my order details. Thank you!`);

  const fullText = lines.join('\n');
  return `https://wa.me/${phone}?text=${encodeURIComponent(fullText)}`;
}

/**
 * Helper to build link from a complete CustomerOrderData object
 */
export function buildWhatsAppLinkFromOrder(order: CustomerOrderData, supportPhone?: string): string {
  return buildWhatsAppLink({
    supportPhone,
    orderId: order.orderId,
    customerName: order.fullName,
    customerPhone: order.phone,
    city: order.city,
    address: order.deliveryAddress,
    pdfInfo: order.pdfInfo,
    config: order.config,
    pricing: order.pricing,
    paymentMethod: order.paymentMethod,
    specialInstructions: order.specialInstructions,
  });
}

/**
 * Builds a WhatsApp URL for custom quote inquiries
 */
export function buildWhatsAppCustomQuoteLink(quote: CustomQuoteRequest): string {
  const activeNumber = getActiveWhatsAppNumber();
  const phone = activeNumber.replace(/\D/g, '');

  const lines = [
    `✨ *CUSTOM CREATIVE REQUEST - ${GPRESS_BRAND.fullName.toUpperCase()}*`,
    `_“${GPRESS_BRAND.tagline}”_`,
    `────────────────────────`,
    `👤 *Name:* ${quote.fullName}`,
    `📞 *Phone:* ${quote.phone}`,
    `📧 *Email:* ${quote.email || 'N/A'}`,
    `🎨 *Product / Service:* ${quote.productType}`,
    `🔢 *Target Quantity:* ${quote.quantity}`,
    quote.dimensionsOrSpecs ? `📐 *Dimensions / Stock:* ${quote.dimensionsOrSpecs}` : '',
    quote.budgetPkr ? `💰 *Target Budget:* ${quote.budgetPkr}` : '',
    `📝 *Project Vision / Notes:*`,
    `${quote.description}`,
    `────────────────────────`,
    `I'd love to discuss feasibility, sample stocks, and get an estimate. Thanks!`,
  ].filter(Boolean);

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
