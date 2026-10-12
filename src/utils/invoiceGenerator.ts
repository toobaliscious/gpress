import { CustomerOrderData } from '../types';
import { formatPKR } from './formatters';
import { GPRESS_BRAND } from '../config/brand';

/**
 * Generates an aesthetic printable/downloadable invoice or verified payment receipt
 */
export function generatePrintableDocumentHtml(
  order: CustomerOrderData,
  type: 'invoice' | 'receipt'
): string {
  const isReceipt = type === 'receipt';
  const docNumber = isReceipt ? (order.receiptNumber || 'REC-PENDING') : (order.invoiceNumber || 'INV-2026-PENDING');
  const docTitle = isReceipt ? 'OFFICIAL PAYMENT RECEIPT' : 'COMPUTERIZED ORDER INVOICE';
  const issueDate = new Date(order.createdAt).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${GPRESS_BRAND.name} - ${docTitle} #${docNumber}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
    body {
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      margin: 0;
      padding: 40px;
      color: #1E293B;
      background: #FFFFFF;
      font-size: 13px;
      line-height: 1.5;
    }
    .container {
      max-width: 780px;
      margin: 0 auto;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 36px;
      position: relative;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #E2E8F0;
      padding-bottom: 24px;
      margin-bottom: 24px;
    }
    .brand-title {
      font-family: 'Playfair Display', serif;
      font-size: 26px;
      font-weight: 700;
      color: #2C4136;
      margin: 0;
    }
    .brand-sub {
      color: #64748B;
      font-size: 11px;
      margin-top: 4px;
    }
    .doc-meta {
      text-align: right;
    }
    .doc-title {
      font-family: 'Playfair Display', serif;
      font-size: 18px;
      font-weight: 700;
      color: #0F172A;
      margin: 0;
      letter-spacing: 0.5px;
    }
    .doc-number {
      font-size: 13px;
      font-weight: 700;
      color: #4E705E;
      margin-top: 4px;
    }
    .columns {
      display: flex;
      justify-content: space-between;
      margin-bottom: 28px;
    }
    .column {
      width: 48%;
    }
    .col-title {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #64748B;
      margin-bottom: 8px;
    }
    .info-line {
      margin: 3px 0;
      color: #1E293B;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    th {
      background: #F8FAFC;
      border-bottom: 2px solid #CBD5E1;
      padding: 10px 12px;
      text-align: left;
      font-size: 11px;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #E2E8F0;
      vertical-align: top;
    }
    .totals-area {
      display: flex;
      justify-content: flex-end;
      margin-top: 10px;
    }
    .totals-table {
      width: 300px;
    }
    .totals-table td {
      padding: 6px 10px;
      border: none;
    }
    .grand-total {
      font-size: 16px;
      font-weight: 800;
      color: #0F172A;
      border-top: 2px solid #CBD5E1 !important;
    }
    .status-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .status-verified {
      background: #DCFCE7;
      color: #166534;
      border: 1px solid #86EFAC;
    }
    .status-pending {
      background: #FEF3C7;
      color: #92400E;
      border: 1px solid #FCD34D;
    }
    .footer {
      border-top: 1px solid #E2E8F0;
      padding-top: 20px;
      margin-top: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      color: #94A3B8;
    }
    .watermark-paid {
      position: absolute;
      top: 45%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-18deg);
      font-family: 'Playfair Display', serif;
      font-size: 80px;
      font-weight: 900;
      color: rgba(78, 112, 94, 0.12);
      pointer-events: none;
      letter-spacing: 12px;
    }
    @media print {
      body { padding: 0; }
      .container { border: none; padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    ${isReceipt && order.paymentStatus === 'verified' ? '<div class="watermark-paid">VERIFIED PAID</div>' : ''}

    <!-- Header -->
    <div class="header">
      <div>
        <h1 class="brand-title">${GPRESS_BRAND.fullName}</h1>
        <div class="brand-sub">${GPRESS_BRAND.tagline} • Artisan Print & Bindery</div>
        <div class="brand-sub">${GPRESS_BRAND.city}, ${GPRESS_BRAND.country} • WhatsApp: ${GPRESS_BRAND.whatsappNumber}</div>
      </div>
      <div class="doc-meta">
        <h2 class="doc-title">${docTitle}</h2>
        <div class="doc-number">#${docNumber}</div>
        <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Date: ${issueDate}</div>
        <div style="margin-top: 6px;">
          <span class="status-badge ${order.paymentStatus === 'verified' ? 'status-verified' : 'status-pending'}">
            Payment: ${order.paymentStatus.toUpperCase()}
          </span>
        </div>
      </div>
    </div>

    <!-- Customer and Order Information -->
    <div class="columns">
      <div class="column">
        <div class="col-title">Billed To</div>
        <div class="info-line" style="font-weight: 700; font-size: 14px;">${order.fullName}</div>
        <div class="info-line">Phone / WhatsApp: ${order.phone}</div>
        <div class="info-line">Email: ${order.email || 'N/A'}</div>
        <div class="info-line">Delivery: ${order.deliveryAddress}, ${order.city}</div>
      </div>
      <div class="column">
        <div class="col-title">Order Reference</div>
        <div class="info-line"><strong>Order Number:</strong> #${order.orderId}</div>
        <div class="info-line"><strong>Order Status:</strong> ${order.status.replace('_', ' ').toUpperCase()}</div>
        <div class="info-line"><strong>Payment Method:</strong> ${order.paymentMethod.replace('_', ' ').toUpperCase()}</div>
        ${order.paymentReference ? `<div class="info-line"><strong>Transaction Ref:</strong> ${order.paymentReference}</div>` : ''}
        ${order.specialInstructions ? `<div class="info-line"><strong>Note:</strong> ${order.specialInstructions}</div>` : ''}
      </div>
    </div>

    <!-- Line Items Table -->
    <table>
      <thead>
        <tr>
          <th>Description & Specifications</th>
          <th style="text-align: center;">Qty</th>
          <th style="text-align: right;">Pages</th>
          <th style="text-align: right;">Amount (PKR)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <strong>Document Printing: ${order.pdfInfo?.name || 'Custom Document'}</strong>
            <div style="font-size: 11px; color: #64748B; margin-top: 2px;">
              • Paper: ${order.config.paperSize.toUpperCase()} (${order.config.paperGsm.replace('_', ' ')})<br>
              • Mode: ${order.config.colorMode === 'bw' ? 'Monochrome Black & White' : 'Full Color'}<br>
              • Printing: ${order.config.printSides === 'double' ? 'Double Sided (Duplex)' : 'Single Sided'}
            </div>
          </td>
          <td style="text-align: center; font-weight: 600;">${order.config.copies}</td>
          <td style="text-align: right;">${order.pricing.totalPages} pgs</td>
          <td style="text-align: right; font-weight: 600;">${formatPKR(order.pricing.totalPrintCost)}</td>
        </tr>

        ${order.pricing.totalBindingCost > 0 ? `
        <tr>
          <td>
            <strong>Finishing & Binding: ${order.config.bindingType.replace('_', ' ').toUpperCase()}</strong>
            <div style="font-size: 11px; color: #64748B;">Includes cover assembly and inspection</div>
          </td>
          <td style="text-align: center;">${order.config.copies}</td>
          <td style="text-align: right;">-</td>
          <td style="text-align: right; font-weight: 600;">${formatPKR(order.pricing.totalBindingCost)}</td>
        </tr>` : ''}

        ${order.pricing.totalLaminationCost > 0 ? `
        <tr>
          <td>
            <strong>Cover Lamination: ${order.config.lamination.toUpperCase()}</strong>
          </td>
          <td style="text-align: center;">${order.config.copies}</td>
          <td style="text-align: right;">-</td>
          <td style="text-align: right; font-weight: 600;">${formatPKR(order.pricing.totalLaminationCost)}</td>
        </tr>` : ''}
      </tbody>
    </table>

    <!-- Totals Table -->
    <div class="totals-area">
      <table class="totals-table">
        <tr>
          <td style="color: #64748B;">Subtotal:</td>
          <td style="text-align: right; font-weight: 600;">${formatPKR(order.pricing.subtotal + (order.pricing.discountAmount || 0))}</td>
        </tr>
        ${order.pricing.discountAmount > 0 ? `
        <tr>
          <td style="color: #166534; font-weight: 600;">Bulk Discount (${order.pricing.discountPercent}%):</td>
          <td style="text-align: right; color: #166534; font-weight: 600;">-${formatPKR(order.pricing.discountAmount)}</td>
        </tr>` : ''}
        ${order.pricing.urgentFee > 0 ? `
        <tr>
          <td style="color: #B45309;">Urgent Rush Queue:</td>
          <td style="text-align: right; color: #B45309; font-weight: 600;">+${formatPKR(order.pricing.urgentFee)}</td>
        </tr>` : ''}
        <tr>
          <td style="color: #64748B;">Shipping (${order.city}):</td>
          <td style="text-align: right; font-weight: 600;">${order.pricing.deliveryFee === 0 ? 'FREE' : formatPKR(order.pricing.deliveryFee)}</td>
        </tr>
        <tr class="grand-total">
          <td>Total Amount:</td>
          <td style="text-align: right;">${formatPKR(order.pricing.grandTotal)}</td>
        </tr>
      </table>
    </div>

    <!-- Footer -->
    <div class="footer">
      <div>This is a computerized ${type} generated by ${GPRESS_BRAND.fullName}. Valid without physical signature.</div>
      <div>Questions? WhatsApp: ${GPRESS_BRAND.whatsappNumber}</div>
    </div>
  </div>

  <div class="no-print" style="text-align: center; margin-top: 24px;">
    <button onclick="window.print()" style="padding: 10px 24px; font-weight: 700; background: #2C4136; color: white; border: none; border-radius: 12px; cursor: pointer; font-size: 13px;">
      Print or Save as PDF
    </button>
  </div>
</body>
</html>`;
}

/**
 * Triggers a new window to print or save the computerized invoice/receipt
 */
export function openPrintableDocument(order: CustomerOrderData, type: 'invoice' | 'receipt'): void {
  const html = generatePrintableDocumentHtml(order, type);
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
  }
}
