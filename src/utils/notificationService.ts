import { CustomerOrderData } from '../types';
import { GPRESS_BRAND } from '../config/brand';
import { formatPKR } from './formatters';

export type NotificationEvent =
  | 'order_placed'
  | 'payment_verified'
  | 'production_started'
  | 'order_dispatched'
  | 'order_delivered'
  | 'review_requested';

export interface PreparedNotification {
  event: NotificationEvent;
  recipientEmail: string;
  recipientPhone: string;
  subject: string;
  bodyText: string;
  isReadyForSending: boolean;
  statusNote: string;
}

/**
 * Checks whether an upstream transactional email provider (e.g. Resend, SendGrid) is active.
 * We do not claim active email sending until real provider credentials are confirmed.
 */
export const isEmailProviderConfigured = Boolean(
  import.meta.env.VITE_RESEND_API_KEY || import.meta.env.VITE_SENDGRID_API_KEY
);

/**
 * Prepares transactional notification templates for customer events.
 */
export function prepareOrderNotification(
  event: NotificationEvent,
  order: CustomerOrderData
): PreparedNotification {
  let subject = '';
  let body = '';

  switch (event) {
    case 'order_placed':
      subject = `[${GPRESS_BRAND.name}] Order Received: #${order.orderId}`;
      body = `Assalam-o-Alaikum ${order.fullName},\n\nThank you for choosing ${GPRESS_BRAND.fullName}. We have received your order #${order.orderId} totaling ${formatPKR(order.pricing.grandTotal)}.\n\nPayment Method: ${order.paymentMethod.toUpperCase()}.\nPlease submit your payment transaction reference or reach out to our studio team on WhatsApp (${GPRESS_BRAND.whatsappNumber}) to proceed into production.\n\nTrack your order anytime using your Order Number and phone number on our website.\n\nWarm regards,\n${GPRESS_BRAND.fullName} Studio`;
      break;

    case 'payment_verified':
      subject = `[${GPRESS_BRAND.name}] Payment Verified - Receipt #${order.receiptNumber || 'REC-CONFIRMED'}`;
      body = `Assalam-o-Alaikum ${order.fullName},\n\nYour payment for order #${order.orderId} (${formatPKR(order.pricing.grandTotal)}) has been verified by our studio accountant. Official receipt #${order.receiptNumber} has been issued.\n\nYour print specifications have moved to our production studio queue.\n\n${GPRESS_BRAND.fullName}`;
      break;

    case 'production_started':
      subject = `[${GPRESS_BRAND.name}] In Production: #${order.orderId}`;
      body = `Hello ${order.fullName},\n\nGreat news! Your document "${order.pdfInfo?.name || 'Document'}" is currently being printed and bound on our high-definition presses.\n\n${GPRESS_BRAND.fullName}`;
      break;

    case 'order_dispatched':
      subject = `[${GPRESS_BRAND.name}] Dispatched: Order #${order.orderId}`;
      body = `Assalam-o-Alaikum ${order.fullName},\n\nYour order #${order.orderId} has been carefully inspected, packed, and handed over for courier delivery to ${order.city}.\n\nDelivery Address: ${order.deliveryAddress}\n\n${GPRESS_BRAND.fullName}`;
      break;

    case 'order_delivered':
      subject = `[${GPRESS_BRAND.name}] Order Delivered: #${order.orderId}`;
      body = `Hello ${order.fullName},\n\nOur records show your package has been delivered. We hope your prints and bindings look wonderful!\n\nIf you have any questions or require additional copies, please contact us on WhatsApp (${GPRESS_BRAND.whatsappNumber}).\n\n${GPRESS_BRAND.fullName}`;
      break;

    case 'review_requested':
      subject = `[${GPRESS_BRAND.name}] How was your printing experience?`;
      body = `Dear ${order.fullName},\n\nThank you for trusting ${GPRESS_BRAND.fullName} with your project. As a growing studio, your genuine feedback means the world to our makers. Reply to this email or share your thoughts on WhatsApp!\n\n${GPRESS_BRAND.fullName}`;
      break;
  }

  return {
    event,
    recipientEmail: order.email || 'customer@example.com',
    recipientPhone: order.phone,
    subject,
    bodyText: body,
    isReadyForSending: isEmailProviderConfigured,
    statusNote: isEmailProviderConfigured
      ? 'Email provider connected and ready to transmit.'
      : 'Email provider not yet configured; message prepared for manual WhatsApp transmission or preview.',
  };
}
