import { CustomerOrderData, PrintJobConfig, PriceBreakdown, PdfFileInfo } from '../types';
import { DEFAULT_PRICING_RATES } from '../config/pricing';
import { formatPKR } from './formatters';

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
 * Creates an encoded WhatsApp URL for immediate contact or order submission.
 */
export function buildWhatsAppLink(params: WhatsAppMessageParams): string {
  const phone = (params.supportPhone || '+923001234567').replace(/\D/g, '');

  if (!params.orderId && !params.config) {
    // Generic inquiry message
    const greetingText = `Assalam-o-Alaikum PrintOS team! 🖨️\nI would like to inquire about printing services and customized products.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(greetingText)}`;
  }

  const lines: string[] = [];
  lines.push(`🖨️ *NEW ORDER INQUIRY - PRINTOS*`);
  if (params.orderId) {
    lines.push(`*Order ID:* #${params.orderId}`);
  }
  lines.push(`──────────────────`);

  if (params.customerName) {
    lines.push(`👤 *Customer:* ${params.customerName}`);
    if (params.customerPhone) lines.push(`📞 *Phone:* ${params.customerPhone}`);
    if (params.city) lines.push(`📍 *City:* ${params.city}`);
    if (params.address) lines.push(`🏠 *Address:* ${params.address}`);
    lines.push(`──────────────────`);
  }

  if (params.pdfInfo) {
    lines.push(`📄 *Document:* ${params.pdfInfo.name}`);
    lines.push(`📑 *Total Pages:* ${params.pdfInfo.pageCount} pages`);
  }

  if (params.config) {
    const bindingName = DEFAULT_PRICING_RATES.bindingRates[params.config.bindingType]?.name || params.config.bindingType;
    const laminationName = DEFAULT_PRICING_RATES.laminationRates[params.config.lamination]?.name || params.config.lamination;
    
    lines.push(`⚙️ *Specifications:*`);
    lines.push(`• Paper: ${params.config.paperSize.toUpperCase()} (${params.config.paperGsm.replace('_', ' ')})`);
    lines.push(`• Color: ${params.config.colorMode === 'bw' ? 'Black & White' : params.config.colorMode === 'color' ? 'Full Color' : 'Custom Pages'}`);
    lines.push(`• Printing: ${params.config.printSides === 'double' ? 'Double Sided (Duplex)' : 'Single Sided'}`);
    lines.push(`• Binding: ${bindingName}`);
    if (params.config.lamination !== 'none') {
      lines.push(`• Lamination: ${laminationName}`);
    }
    lines.push(`• Copies: *${params.config.copies}*`);
    if (params.config.urgentOrder) {
      lines.push(`⚡ *Priority:* Urgent 24h Order`);
    }
  }

  if (params.pricing) {
    lines.push(`──────────────────`);
    lines.push(`💰 *PRICING BREAKDOWN:*`);
    lines.push(`• Print Cost: ${formatPKR(params.pricing.totalPrintCost)}`);
    if (params.pricing.totalBindingCost > 0) {
      lines.push(`• Binding Cost: ${formatPKR(params.pricing.totalBindingCost)}`);
    }
    if (params.pricing.discountAmount > 0) {
      lines.push(`• Bulk Discount (${params.pricing.discountPercent}%): -${formatPKR(params.pricing.discountAmount)}`);
    }
    lines.push(`• Delivery Fee: ${params.pricing.deliveryFee === 0 ? 'FREE' : formatPKR(params.pricing.deliveryFee)}`);
    lines.push(`💵 *GRAND TOTAL:* *${formatPKR(params.pricing.grandTotal)}*`);
  }

  if (params.paymentMethod) {
    const methodNames: Record<string, string> = {
      cod: 'Cash on Delivery (COD)',
      bank_transfer: 'Direct Bank Transfer / Raast',
      easypaisa_jazzcash: 'EasyPaisa / JazzCash',
    };
    lines.push(`💳 *Payment Method:* ${methodNames[params.paymentMethod] || params.paymentMethod}`);
  }

  if (params.specialInstructions) {
    lines.push(`📝 *Note:* ${params.specialInstructions}`);
  }

  lines.push(`──────────────────`);
  lines.push(`Please confirm my order and share invoice/payment details. Thank you!`);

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
