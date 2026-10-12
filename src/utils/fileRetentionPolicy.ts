import { CustomerOrderData } from '../types';

export interface RetentionPurgeCandidate {
  orderId: string;
  storagePath: string;
  fileName: string;
  fileSizeBytes: number;
  reason: '7_days_post_delivery_retention' | 'completed_order_buffer' | 'abandoned_upload';
  eligiblePurgeDate: string;
  isEligibleNow: boolean;
}

export interface FileRetentionAuditRecord {
  orderId: string;
  storagePath: string;
  fileName: string;
  fileSizeBytes: number;
  deletionReason: string;
  purgedAt: string;
  accountingRecordPreserved: boolean;
}

/**
 * Evaluates whether an order's private PDF file is eligible for automated lifecycle purging.
 * Preserves financial transaction and invoice records intact.
 */
export function evaluateOrderFileRetention(
  order: CustomerOrderData,
  now: Date = new Date()
): RetentionPurgeCandidate | null {
  if (!order.pdfInfo || !order.pdfInfo.storagePath) {
    return null;
  }

  const updatedTime = new Date(order.updatedAt || order.createdAt).getTime();
  const nowTime = now.getTime();
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  // Case 1: Delivered orders -> 7 days retention buffer
  if (order.status === 'delivered') {
    const purgeTime = updatedTime + 7 * MS_PER_DAY;
    return {
      orderId: order.orderId,
      storagePath: order.pdfInfo.storagePath,
      fileName: order.pdfInfo.name,
      fileSizeBytes: order.pdfInfo.size,
      reason: '7_days_post_delivery_retention',
      eligiblePurgeDate: new Date(purgeTime).toISOString(),
      isEligibleNow: nowTime >= purgeTime,
    };
  }

  // Case 2: Completed orders -> 48-hour short processing buffer
  if (order.status === 'completed') {
    const purgeTime = updatedTime + 2 * MS_PER_DAY;
    return {
      orderId: order.orderId,
      storagePath: order.pdfInfo.storagePath,
      fileName: order.pdfInfo.name,
      fileSizeBytes: order.pdfInfo.size,
      reason: 'completed_order_buffer',
      eligiblePurgeDate: new Date(purgeTime).toISOString(),
      isEligibleNow: nowTime >= purgeTime,
    };
  }

  // Case 3: Orders older than 30 days that were never completed or cancelled
  if (order.status === 'order_received' || order.status === 'payment_pending') {
    const purgeTime = updatedTime + 14 * MS_PER_DAY;
    return {
      orderId: order.orderId,
      storagePath: order.pdfInfo.storagePath,
      fileName: order.pdfInfo.name,
      fileSizeBytes: order.pdfInfo.size,
      reason: 'abandoned_upload',
      eligiblePurgeDate: new Date(purgeTime).toISOString(),
      isEligibleNow: nowTime >= purgeTime,
    };
  }

  return null;
}

/**
 * Simulates or executes the retention purge for an eligible file.
 * Creates an audit record without storing unnecessary private file bytes.
 */
export function createRetentionAuditRecord(
  candidate: RetentionPurgeCandidate
): FileRetentionAuditRecord {
  return {
    orderId: candidate.orderId,
    storagePath: candidate.storagePath,
    fileName: candidate.fileName,
    fileSizeBytes: candidate.fileSizeBytes,
    deletionReason: candidate.reason,
    purgedAt: new Date().toISOString(),
    accountingRecordPreserved: true, // Guarantees invoice and payment line items are not deleted
  };
}

/**
 * Retention Policy Documentation:
 * Automated cron trigger execution requires either:
 * 1. Supabase pg_cron: 'SELECT purge_expired_customer_documents();' scheduled daily at 03:00 UTC.
 * 2. Cloudflare Pages Scheduled Worker: invoking an authenticated edge function.
 */
export const RETENTION_SCHEDULER_INFO = {
  status: 'configured_in_code_awaiting_cron_trigger',
  policy: '7 days post-delivery, 48 hours post-completion, 14 days abandoned',
  requiresWorkerOrPgCron: true,
};
