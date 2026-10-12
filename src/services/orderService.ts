import { CustomerOrderData, OrderStatus, OutsourcedSupplierRecord } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { validateOrderPricing } from '../utils/serverPriceValidator';

const LOCAL_STORAGE_ORDERS_KEY = 'gpress_orders_store_v2';
let memoryStoreFallback: Record<string, string> = {};

/**
 * Generate a cryptographically strong tracking token
 */
function generateTrackingToken(): string {
  const array = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(array);
    return 'tk_' + Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  return 'tk_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * In-memory / local storage loader
 */
function getStoredOrders(): CustomerOrderData[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(LOCAL_STORAGE_ORDERS_KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    }
    const raw = memoryStoreFallback[LOCAL_STORAGE_ORDERS_KEY];
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading stored orders:', err);
    return [];
  }
}

function saveStoredOrders(orders: CustomerOrderData[]): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } else {
      memoryStoreFallback[LOCAL_STORAGE_ORDERS_KEY] = JSON.stringify(orders);
    }
  } catch (err) {
    console.error('Error saving stored orders:', err);
  }
}

export const OrderService = {
  /**
   * Resets local/memory store (used for tests)
   */
  _resetStore(): void {
    memoryStoreFallback = {};
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LOCAL_STORAGE_ORDERS_KEY);
    }
  },

  /**
   * Creates a new persistent order with trusted server price validation.
   */
  async createOrder(params: {
    fullName: string;
    phone: string;
    email: string;
    city: string;
    deliveryAddress: string;
    specialInstructions?: string;
    paymentMethod: CustomerOrderData['paymentMethod'];
    pdfInfo?: CustomerOrderData['pdfInfo'];
    config: CustomerOrderData['config'];
    clientGrandTotal?: number;
  }): Promise<CustomerOrderData> {
    const pageCount = params.pdfInfo?.pageCount || 10;
    
    // Server-side trusted pricing re-calculation
    const validation = validateOrderPricing(
      pageCount,
      params.config,
      params.city,
      params.clientGrandTotal
    );

    const orderNumber = `GP-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingToken = generateTrackingToken();
    const invoiceNumber = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: CustomerOrderData = {
      orderId: orderNumber,
      trackingToken,
      fullName: params.fullName.trim(),
      phone: params.phone.trim(),
      email: params.email?.trim() || 'customer@ghazipress.pk',
      city: params.city,
      deliveryAddress: params.deliveryAddress.trim(),
      specialInstructions: params.specialInstructions?.trim() || undefined,
      paymentMethod: params.paymentMethod,
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pdfInfo: params.pdfInfo,
      config: params.config,
      pricing: validation.validatedPricing,
      status: 'order_received',
      fulfillmentType: 'in_house',
      invoiceNumber,
      statusHistory: [
        {
          status: 'order_received',
          timestamp: new Date().toISOString(),
          note: 'Order successfully created and assigned to production queue.',
        },
      ],
    };

    // Save to persistent storage
    const currentOrders = getStoredOrders();
    currentOrders.unshift(newOrder);
    saveStoredOrders(currentOrders);

    // Sync with Supabase if configured
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('orders').insert({
          order_number: newOrder.orderId,
          tracking_token: newOrder.trackingToken,
          customer_name: newOrder.fullName,
          customer_phone: newOrder.phone,
          customer_email: newOrder.email,
          delivery_city: newOrder.city,
          delivery_address: newOrder.deliveryAddress,
          special_instructions: newOrder.specialInstructions,
          pricing_breakdown: newOrder.pricing,
          subtotal_pkr: newOrder.pricing.subtotal,
          discount_pkr: newOrder.pricing.discountAmount,
          delivery_pkr: newOrder.pricing.deliveryFee,
          grand_total_pkr: newOrder.pricing.grandTotal,
          order_status: newOrder.status,
          fulfillment_type: newOrder.fulfillmentType,
          payment_method: newOrder.paymentMethod,
          payment_status: newOrder.paymentStatus,
          invoice_number: newOrder.invoiceNumber,
          pdf_storage_path: newOrder.pdfInfo?.storagePath,
          pdf_file_name: newOrder.pdfInfo?.name,
          pdf_file_size_bytes: newOrder.pdfInfo?.size,
          pdf_page_count: newOrder.pdfInfo?.pageCount,
        });
      } catch (err) {
        console.warn('Supabase remote insert fallback to local:', err);
      }
    }

    return newOrder;
  },

  /**
   * Securely retrieve order by order number and phone or tracking token.
   * Protects customer privacy.
   */
  async getOrderByTracking(orderNumber: string, phoneOrToken: string): Promise<CustomerOrderData | null> {
    const cleanNumber = orderNumber.trim().toUpperCase().replace('#', '');
    const cleanAuth = phoneOrToken.trim();

    // Check local store
    const orders = getStoredOrders();
    const matched = orders.find((o) => {
      const matchOrder = o.orderId.toUpperCase() === cleanNumber;
      if (!matchOrder) return false;

      // Validate matching phone or token
      const matchPhone = o.phone.replace(/\D/g, '').endsWith(cleanAuth.replace(/\D/g, '')) && cleanAuth.length >= 7;
      const matchToken = o.trackingToken === cleanAuth;
      return matchPhone || matchToken;
    });

    if (matched) return matched;

    // Check Supabase if configured
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('order_number', cleanNumber)
          .single();

        if (data && !error) {
          const matchPhone = data.customer_phone.replace(/\D/g, '').endsWith(cleanAuth.replace(/\D/g, ''));
          const matchToken = data.tracking_token === cleanAuth;
          if (matchPhone || matchToken) {
            return {
              orderId: data.order_number,
              trackingToken: data.tracking_token,
              fullName: data.customer_name,
              phone: data.customer_phone,
              email: data.customer_email,
              city: data.delivery_city,
              deliveryAddress: data.delivery_address,
              specialInstructions: data.special_instructions,
              paymentMethod: data.payment_method,
              paymentStatus: data.payment_status,
              createdAt: data.created_at,
              updatedAt: data.updated_at,
              config: data.pricing_breakdown?.config || {},
              pricing: data.pricing_breakdown,
              status: data.order_status,
              fulfillmentType: data.fulfillment_type,
              invoiceNumber: data.invoice_number,
              receiptNumber: data.receipt_number,
            } as CustomerOrderData;
          }
        }
      } catch (err) {
        console.warn('Supabase query error:', err);
      }
    }

    return null;
  },

  /**
   * Submit payment reference or screenshot proof.
   * Does NOT mark order as verified—marks it as 'payment_submitted' awaiting admin review.
   */
  async submitPaymentProof(
    orderId: string,
    reference: string,
    proofUrl?: string
  ): Promise<CustomerOrderData | null> {
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.orderId === orderId);
    if (index === -1) return null;

    const order = orders[index];
    order.paymentReference = reference.trim();
    if (proofUrl) order.paymentProofUrl = proofUrl;
    order.paymentStatus = 'submitted';
    order.status = 'payment_submitted';
    order.updatedAt = new Date().toISOString();

    if (!order.statusHistory) order.statusHistory = [];
    order.statusHistory.push({
      status: 'payment_submitted',
      timestamp: new Date().toISOString(),
      note: `Payment proof reference submitted: ${reference.trim()}`,
    });

    orders[index] = order;
    saveStoredOrders(orders);
    return order;
  },

  /**
   * Admin-only: Verify payment and generate official receipt number
   */
  async verifyPayment(orderId: string, adminName: string): Promise<CustomerOrderData | null> {
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.orderId === orderId);
    if (index === -1) return null;

    const order = orders[index];
    order.paymentStatus = 'verified';
    order.status = 'payment_verified';
    order.updatedAt = new Date().toISOString();
    order.receiptNumber = `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (!order.statusHistory) order.statusHistory = [];
    order.statusHistory.push({
      status: 'payment_verified',
      timestamp: new Date().toISOString(),
      note: `Payment officially verified by ${adminName}. Receipt ${order.receiptNumber} generated.`,
    });

    orders[index] = order;
    saveStoredOrders(orders);
    return order;
  },

  /**
   * Admin-only: Update order status along lifecycle
   */
  async updateOrderStatus(
    orderId: string,
    newStatus: OrderStatus,
    note?: string,
    adminName: string = 'Studio Admin'
  ): Promise<CustomerOrderData | null> {
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.orderId === orderId);
    if (index === -1) return null;

    const order = orders[index];
    order.status = newStatus;
    order.updatedAt = new Date().toISOString();

    if (!order.statusHistory) order.statusHistory = [];
    order.statusHistory.push({
      status: newStatus,
      timestamp: new Date().toISOString(),
      note: note || `Status updated to ${newStatus} by ${adminName}`,
    });

    orders[index] = order;
    saveStoredOrders(orders);
    return order;
  },

  /**
   * Admin-only: Record outsourced supplier costs and completion
   */
  async recordOutsourcedSupplier(
    orderId: string,
    record: OutsourcedSupplierRecord
  ): Promise<CustomerOrderData | null> {
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.orderId === orderId);
    if (index === -1) return null;

    const order = orders[index];
    order.outsourcing = record;
    order.fulfillmentType = 'outsourced';
    order.updatedAt = new Date().toISOString();

    orders[index] = order;
    saveStoredOrders(orders);
    return order;
  },

  /**
   * Get all orders for Admin Dashboard
   */
  getAllOrders(): CustomerOrderData[] {
    return getStoredOrders();
  },

  /**
   * Export all orders to CSV
   */
  exportOrdersToCSV(): string {
    const orders = getStoredOrders();
    if (orders.length === 0) return 'Order ID,Customer,Phone,City,Amount,Status,Payment,Created\n';

    const header = ['Order ID', 'Customer Name', 'Phone', 'City', 'Subtotal', 'Delivery', 'Grand Total', 'Status', 'Payment Method', 'Payment Status', 'Fulfillment', 'Created At'];
    const rows = orders.map((o) => [
      `"${o.orderId}"`,
      `"${o.fullName}"`,
      `"${o.phone}"`,
      `"${o.city}"`,
      o.pricing.subtotal,
      o.pricing.deliveryFee,
      o.pricing.grandTotal,
      `"${o.status}"`,
      `"${o.paymentMethod}"`,
      `"${o.paymentStatus}"`,
      `"${o.fulfillmentType}"`,
      `"${o.createdAt}"`,
    ]);

    return [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
  },
};
